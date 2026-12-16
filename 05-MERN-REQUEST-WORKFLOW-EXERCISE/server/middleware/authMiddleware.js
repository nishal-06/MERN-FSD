const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");
const { AppError } = require("./errorMiddleware");

const protect = async (req, res, next) => {
  const { token } = req.cookies;
  if (!token) throw new AppError(401, "Not authorized, please login");

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    throw new AppError(401, err.name === "TokenExpiredError"
      ? "Token expired, please login again" : "Invalid token");
  }

  req.user = await User.findById(decoded.id);
  if (!req.user) throw new AppError(401, "User no longer exists");
  next();
};

const requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) throw new AppError(403, `Access denied: ${role} role required`);
  next();
};

module.exports = { protect, requireRole };
