
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');

const router = express.Router();

// Registrierung
router.post('/register', async (req, res) => {

    try {
        const { email, password, display_name } = req.body;

        if (!email || !password || !display_name) {
            return res.status(400).json({
                message: 'Bitte alle Felder ausfüllen!'
            });
        }

        const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message: 'Das Passwort benötigt mindestens 8 Zeichen, einen Großbuchstaben, eine Zahl und ein Sonderzeichen!'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const result = await pool.query(
            `INSERT INTO users (email, password, display_name)
             VALUES ($1, $2, $3)
             RETURNING id, email, display_name`,
            [email.trim().toLowerCase(), hashedPassword, display_name.trim()]
        );

        res.status(201).json({
            message: 'Registrierung erfolgreich!',
            user: result.rows[0]
        });

    } catch (error) {

        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Diese E-Mail-Adresse ist bereits registriert!'
            });
        }

        console.error(error);
        res.status(500).json({
            message: 'Fehler bei der Registrierung!'
        });
    }
});


// Login
router.post('/login', async (req, res) => {

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Bitte E-Mail und Passwort eingeben!'
            });
        }

        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email.trim().toLowerCase()]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'E-Mail oder Passwort falsch!'
            });
        }

        const user = result.rows[0];

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: 'E-Mail oder Passwort falsch!'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '8h'
            }
        );

        res.json({
            message: 'Login erfolgreich!',
            token,
            user: {
                id: user.id,
                email: user.email,
                display_name: user.display_name
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Login!'
        });
    }
});

module.exports = router;
