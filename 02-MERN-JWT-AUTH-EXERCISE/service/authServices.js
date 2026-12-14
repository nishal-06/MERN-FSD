const User = require("../model/userSchema");
const appError = require("../utils/appError");

// role is deliberately not accepted here
const registerUser = ({ name, email, password, age }) =>
  User.create({ name, email, password, age });

const loginUser = async ({ email, password }) => {
  if (!email || !password || typeof email !== "string" || typeof password !== "string") {
    throw appError(400, "Email and password are required");
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user) throw appError(404, "User not found with this email");
  if (!(await user.comparePassword(password))) throw appError(401, "Incorrect password");
  return user;
};

module.exports = { registerUser, loginUser };
