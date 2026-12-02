
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./config/database');

const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const authenticateToken = require('./middleware/auth');

const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// Öffentliche Routen
app.use('/api/auth', authRoutes);

// Geschützte Routen
app.use('/api/events', authenticateToken, eventRoutes);

// Datenbank-Test
app.get('/api/db-test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({ time: result.rows[0].now });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Datenbankfehler!' });
    }
});

// Server starten
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
