const { query } = require('../config/db');

function getHealth(req, res) {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
}

async function getDbHealth(req, res) {
  try {
    await query('SELECT 1');
    res.status(200).json({ status: 'ok', db: 'connected' });
  } catch (err) {
    res.status(503).json({ status: 'error', db: 'disconnected', message: err.message || err.code });
  }
}

module.exports = { getHealth, getDbHealth };
