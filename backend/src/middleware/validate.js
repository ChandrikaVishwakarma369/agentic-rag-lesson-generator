const AppError = require('../utils/AppError');

function validateBody(schema) {
  return function validate(req, res, next) {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        new AppError('Invalid request body', 400, result.error.flatten())
      );
    }

    req.validated = result.data;
    next();
  };
}

module.exports = { validateBody };
