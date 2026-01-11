const express = require('express');
const router = express.Router();
const { getPool } = require('../db/connection');

router.get('/status', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT 1 as status');
    res.json({ connected: true, status: 'ok' });
  } catch (error) {
    console.error('Error checking database status:', error);
    res.status(500).json({ connected: false, error: error.message });
  }
});

router.get('/query', async (req, res) => {
  try {
    const pool = getPool();
    const { sql } = req.query;

    if (!sql) {
      return res.status(400).json({ error: 'SQL query required' });
    }

    const [rows] = await pool.query(sql);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error executing query:', error);
    res.status(500).json({ error: error.message });
  }
});

router.post('/execute', async (req, res) => {
  try {
    const pool = getPool();
    const { sql, params } = req.body;

    if (!sql) {
      return res.status(400).json({ error: 'SQL query required' });
    }

    const [result] = await pool.query(sql, params || []);
    res.json({ success: true, result });
  } catch (error) {
    console.error('Error executing query:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
