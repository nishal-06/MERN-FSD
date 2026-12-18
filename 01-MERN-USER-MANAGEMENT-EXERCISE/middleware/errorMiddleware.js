// Error-handling middleware: must have exactly four parameters.
const errorMiddleware = (err, req, res, next) => {
  // Mongoose validation failure -> 400 with a list of messages
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }

  // Malformed ObjectId cast -> 400
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  }

  // Duplicate key (unique email) -> 409
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: "Email already exists" });
  }

  // Broken JSON body -> 400
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON in request body" });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal Server Error" : err.message,
  });
};

module.exports = errorMiddleware;
