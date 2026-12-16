class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = status === 500 ? "Internal server error" : err.message;
  let errors;

  if (err.name === "ValidationError") {
    status = 400;
    message = "Validation failed";
    errors = Object.values(err.errors).map((e) =>
      e.name === "CastError" ? `${e.path} has an invalid value` : e.message);
  } else if (err.code === 11000) {
    status = 409;
    message = "Email already exists";
  } else if (err.type === "entity.parse.failed") {
    message = "Invalid JSON body";
  }

  if (status === 500) console.error(err);
  res.status(status).json({ success: false, message, errors });
};

module.exports = { AppError, errorHandler };
