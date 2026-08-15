const { Pool } = require('pg');
const { db } = require('./env');

const pool = new Pool({
  host: db.host,
  port: db.port,
  user: db.user,
  password: db.password,
  database: db.database,
});

pool.on('error', (err) => {
  console.error('Erro inesperado no pool do Postgres', err);
});

function query(text, params) {
  return pool.query(text, params);
}

module.exports = { pool, query };
