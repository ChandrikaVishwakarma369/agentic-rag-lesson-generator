const { sendError } = require('../utils/apiResponse');

function notFound(req, res) {
  sendError(res, {
    statusCode: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

module.exports = notFound;
