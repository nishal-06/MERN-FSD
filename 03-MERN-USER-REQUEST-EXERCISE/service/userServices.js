const User = require('../model/userSchema');
const Request = require('../model/requestSchema');
const { AppError } = require('../middleware/errorMiddleware');

const getUser = async (id) => {
  if (!/^[a-f\d]{24}$/i.test(id)) throw new AppError(400, 'Invalid user id');
  const user = await User.findById(id);
  if (!user) throw new AppError(404, 'User not found');
  return user;
};

exports.getUser = getUser;
exports.getUsers = () => User.find();

exports.getUserRequests = async (id) => {
  await getUser(id);
  return Request.find({ user: id });
};

exports.deleteUser = async (id) => {
  const user = await getUser(id);
  if (user.role === 'ADMIN') throw new AppError(403, 'ADMIN account cannot be deleted');
  const { deletedCount } = await Request.deleteMany({ user: user._id });
  await user.deleteOne();
  return deletedCount;
};
