const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");
const { AppError } = require("../middleware/errorMiddleware");

const publicUser = ({ _id, name, email, age, role }) => ({ _id, name, email, age, role });

const register = async ({ name, email, password, age }) => {
  // role is never taken from the body
  const user = await User.create({ name, email, password, age });
  return publicUser(user);
};

const login = async ({ email, password }) => {
  if (typeof email !== "string" || typeof password !== "string" || !email || !password)
    throw new AppError(400, "Email and password are required");
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user) throw new AppError(404, "User not found with this email");
  if (!(await bcrypt.compare(password, user.password)))
    throw new AppError(401, "Incorrect password");
  return publicUser(user);
};

module.exports = { register, login, publicUser };
