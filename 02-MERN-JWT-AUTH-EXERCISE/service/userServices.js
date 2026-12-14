const mongoose = require("mongoose");
const User = require("../model/userSchema");
const appError = require("../utils/appError");

const getUserById = async (id) => {
  if (!mongoose.isValidObjectId(id)) throw appError(400, "Invalid user id");
  const user = await User.findById(id);
  if (!user) throw appError(404, "User not found");
  return user;
};

const getAllUsers = () => User.find();

const updateUser = async (id, body) => {
  const user = await getUserById(id);
  const fields = ["name", "email", "password", "age", "role"];
  const sent = fields.filter((key) => body[key] !== undefined);
  if (sent.length === 0) throw appError(400, "No fields provided to update");
  sent.forEach((key) => user.set(key, body[key]));
  return user.save(); // runs validation and password hashing
};

const deleteUser = async (id) => {
  const user = await getUserById(id);
  await user.deleteOne();
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
