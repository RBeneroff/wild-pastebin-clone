const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
require('dotenv').config();

const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// middlware
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST', 'DELETE'],
  credentials: true
}));
app.use(express.json());

// generate unique id for pastes
function generateId() {
  return crypto.randomBytes(6).toString('base64url');
}

// health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'server is running' });
});

// create a new paste
app.post('/api/pastes', async (req, res) => {
  try {
    const { content, expiresInHours } = req.body;

    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'content is required' });
    }

    const id = generateId();

    let query, values;

    if (expiresInHours) {
      // calculate expiry time on the server using PostgreSQL interval
      query = `
        INSERT INTO pastes (id, content, expires_at, created_at)
        VALUES ($1, $2, NOW() + INTERVAL '${parseInt(expiresInHours)} hours', NOW())
        RETURNING *
      `;
      values = [id, content];
    } else {
      query = `
        INSERT INTO pastes (id, content, expires_at, created_at)
        VALUES ($1, $2, NULL, NOW())
        RETURNING *
      `;
      values = [id, content];
    }

    const result = await pool.query(query, values);

    res.status(201).json({
        id: result.rows[0].id,
        url: `/paste/${result.rows[0].id}`
    });
  } catch (error) {
    console.error('error creating paste:', error);
    res.status(500).json({ error: 'failed to create paste' });
  }
});

// get paste by id
app.get('/api/pastes/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const query = `
      SELECT id, content, created_at, expires_at
      FROM pastes
      WHERE id = $1
      AND (expires_at IS NULL OR expires_at > NOW())
    `;

    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'paste not found or expired' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('error fetching paste:', error);
    res.status(500).json({ error: 'failed to fetch paste' });
  }
});

// delete expired pastes - for cleanup function
// (TODO)
app.delete('/api/pastes/cleanup', async (req, res) => {
  try {
    const query = `
      DELETE FROM pastes
      WHERE expires_at IS NOT NULL AND expires_at < NOW()
      RETURNING id
    `;

    const result = await pool.query(query);

    res.json({
      message: 'cleanup complete',
      deletedCount: result.rowCount
    });
  } catch (error) {
    console.error('error cleaning up pastes:', error);
    res.status(500).json({ error: 'cleanup failed' });
  }
});

app.listen(PORT, () => {
  console.log(`server running on port: ${PORT}`);
});