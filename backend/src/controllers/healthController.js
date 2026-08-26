const { sendSuccess } = require('../utils/apiResponse');

function getHealth(req, res) {
  return sendSuccess(res, {
    message: 'API is running',
  });
}

module.exports = {
  getHealth,
};
