const { nodeEnv } = require('../config/env');

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Internal Server Error',
    ...(nodeEnv === 'development' && { stack: err.stack }),
  });
}

module.exports = errorHandler;
