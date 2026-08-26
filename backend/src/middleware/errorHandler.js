const { sendError } = require('../utils/apiResponse');

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500 && process.env.NODE_ENV === 'production'
      ? 'Internal Server Error'
      : err.message || 'Internal Server Error';

  if (statusCode >= 500) {
    console.error(err);
  }

  sendError(res, {
    statusCode,
    message,
    details: statusCode < 500 || process.env.NODE_ENV !== 'production' ? err.details : undefined,
  });
}

module.exports = errorHandler;
