const app = require('./app');
const { port } = require('./config/env');
const { pool } = require('./config/db');

const server = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

async function shutdown() {
  server.close(() => console.log('HTTP server encerrado'));
  await pool.end();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
