const service = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
});

const send = (res, status, message, data) =>
  res.status(status).json({ success: true, message, data });

exports.register = async (req, res) =>
  send(res, 201, "User registered successfully", await service.register(req.body || {}));

exports.login = async (req, res) => {
  const user = await service.login(req.body || {});
  res.cookie("token", generateToken(user._id), { ...cookieOptions(), maxAge: 24 * 60 * 60 * 1000 });
  send(res, 200, "Login successful", user);
};

exports.logout = (req, res) => {
  res.clearCookie("token", cookieOptions());
  send(res, 200, "Logged out successfully");
};

exports.me = (req, res) =>
  send(res, 200, "User fetched successfully", service.publicUser(req.user));
