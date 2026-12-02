
const express = require('express');
const pool = require('../config/database');

const router = express.Router();


// Veröffentlichte Veranstaltungen abrufen
router.get('/', async (req, res) => {

    try {
        const result = await pool.query(`
            SELECT
                events.*,
                users.display_name AS creator
            FROM events
            JOIN users ON events.user_id = users.id
            WHERE events.published = TRUE
            ORDER BY events.created_at DESC
        `);

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Laden der Veranstaltungen!'
        });
    }
});


// Eigene Veranstaltungen abrufen
router.get('/my', async (req, res) => {

    try {
        const result = await pool.query(`
            SELECT *
            FROM events
            WHERE user_id = $1
            ORDER BY created_at DESC
        `, [req.user.id]);

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Laden deiner Veranstaltungen!'
        });
    }
});


// Einzelne Veranstaltung abrufen
router.get('/:id', async (req, res) => {

    try {
        const result = await pool.query(`
            SELECT
                events.*,
                users.display_name AS creator
            FROM events
            JOIN users ON events.user_id = users.id
            WHERE events.id = $1
        `, [req.params.id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Veranstaltung nicht gefunden!'
            });
        }

        const event = result.rows[0];

        if (!event.published && event.user_id !== req.user.id) {
            return res.status(403).json({
                message: 'Diese Veranstaltung ist nicht veröffentlicht!'
            });
        }

        res.json(event);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Laden der Veranstaltung!'
        });
    }
});


// Veranstaltung erstellen
router.post('/', async (req, res) => {

    try {
        const {
            title,
            short_description,
            description,
            image
        } = req.body;

        if (!title || !short_description || !description) {
            return res.status(400).json({
                message: 'Bitte alle Pflichtfelder ausfüllen!'
            });
        }

        const result = await pool.query(`
            INSERT INTO events
            (user_id, title, short_description, description, image)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        `, [
            req.user.id,
            title,
            short_description,
            description,
            image || null
        ]);

        res.status(201).json({
            message: 'Veranstaltung erstellt!',
            event: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Erstellen!'
        });
    }
});


// Veranstaltung bearbeiten
router.put('/:id', async (req, res) => {

    try {
        const {
            title,
            short_description,
            description,
            image
        } = req.body;

        const result = await pool.query(`
            UPDATE events
            SET
                title = $1,
                short_description = $2,
                description = $3,
                image = $4,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $5 AND user_id = $6
            RETURNING *
        `, [
            title,
            short_description,
            description,
            image || null,
            req.params.id,
            req.user.id
        ]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Veranstaltung nicht gefunden oder keine Berechtigung!'
            });
        }

        res.json({
            message: 'Veranstaltung aktualisiert!',
            event: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Bearbeiten!'
        });
    }
});


// Veröffentlichung umschalten
router.patch('/:id/publish', async (req, res) => {

    try {
        const { published } = req.body;

        if (typeof published !== 'boolean') {
            return res.status(400).json({
                message: 'Ungültiger Veröffentlichungsstatus!'
            });
        }

        const result = await pool.query(`
            UPDATE events
            SET published = $1,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $2 AND user_id = $3
            RETURNING *
        `, [published, req.params.id, req.user.id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Veranstaltung nicht gefunden oder keine Berechtigung!'
            });
        }

        res.json({
            message: 'Veröffentlichungsstatus geändert!',
            event: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Veröffentlichen!'
        });
    }
});


// Veranstaltung löschen
router.delete('/:id', async (req, res) => {

    try {
        const result = await pool.query(`
            DELETE FROM events
            WHERE id = $1 AND user_id = $2
            RETURNING id
        `, [req.params.id, req.user.id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Veranstaltung nicht gefunden oder keine Berechtigung!'
            });
        }

        res.json({
            message: 'Veranstaltung gelöscht!'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Löschen!'
        });
    }
});

module.exports = router;
