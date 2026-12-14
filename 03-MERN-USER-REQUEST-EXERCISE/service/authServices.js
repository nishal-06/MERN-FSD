const bcrypt = require('bcryptjs');
const User = require('../model/userSchema');
const { AppError } = require('../middleware/errorMiddleware');

// role is never taken from the body
exports.register = ({ name, email, password, age } = {}) => User.create({ name, email, password, age });

exports.login = async ({ email, password } = {}) => {
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new AppError(400, 'Email and password are required');
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError(401, 'Invalid email or password');
  }
  return user;
};
