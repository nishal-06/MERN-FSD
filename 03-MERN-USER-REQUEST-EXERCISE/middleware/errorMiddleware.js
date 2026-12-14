class AppError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

const notFound = (req, res) => res.status(404).json({ success: false, message: 'Route not found' });

const errorHandler = (err, req, res, next) => {
  let { status, message, errors } = err;
  if (err.name === 'ValidationError') {
    status = 400;
    message = 'Validation failed';
    errors = Object.values(err.errors).map((e) => e.message);
  } else if (err.code === 11000) {
    status = 409;
    message = 'Email already exists';
  } else if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON body';
  } else if (!(err instanceof AppError)) {
    console.error(err);
    status = 500;
    message = 'Internal server error';
  }
  res.status(status).json({ success: false, message, errors });
};

module.exports = { AppError, notFound, errorHandler };
