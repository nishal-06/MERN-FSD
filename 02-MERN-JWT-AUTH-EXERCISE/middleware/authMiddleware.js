const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");
const appError = require("../utils/appError");

// Authentication: who are you?
const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) throw appError(401, "Not authorized, please login");
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) throw appError(401, "User no longer exists");
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

// Authorization: are you allowed?
const authorizeRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(appError(403, `Access denied: ${roles.join(" or ")} role required`));
  }
  next();
};

const ownProfileOrAdmin = (req, res, next) => {
  if (req.user.role === "ADMIN" || String(req.user._id) === req.params.id) return next();
  next(appError(403, "Access denied: you can only access your own profile"));
};

module.exports = { protect, authorizeRoles, ownProfileOrAdmin };
