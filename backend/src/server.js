const pool = require('./config/database');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test-Route
app.get('/api/test', (req, res) => {
    res.json({
        message: 'Verbindung zum Backend erfolgreich!'
    });
});

app.get('/api/db-test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.json({
            message: 'Datenbankverbindung erfolgreich!',
            time: result.rows[0].now
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Datenbankverbindung fehlgeschlagen!'
        });
    }
});

// Server starten
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
