
const mongoose = require("mongoose");
const User = require("../model/userschema");

const createHttpError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};


const createUser = async (userData) => {
  const user = new User(userData);
  return await user.save();
};


const fetchAllUsers = async () => {
  return await User.find().select("-password -__v");
};


const fetchUserById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user ID format");
  }

  const user = await User.findById(id);

  if (!user) {
    throw createHttpError(404, "User not found");
  }

  return user;
};


const modifyUserById = async (id, updateData) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user ID format");
  }

  if (!updateData || Object.keys(updateData).length === 0) {
    throw createHttpError(400, "Request body cannot be empty");
  }

  const user = await User.findById(id).select("+password");

  if (!user) {
    throw createHttpError(404, "User not found");
  }

  const allowedFields = ["name", "email", "password"];

  Object.keys(updateData).forEach((key) => {
    if (allowedFields.includes(key)) {
      user[key] = updateData[key];
    }
  });

  await user.save();

  return user;
};


const removeUserById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user ID format");
  }

  const deletedUser = await User.findByIdAndDelete(id);

  if (!deletedUser) {
    throw createHttpError(404, "User not found");
  }

  return deletedUser;
};

module.exports = {
  createUser,
  fetchAllUsers,
  fetchUserById,
  modifyUserById,
  removeUserById,
};
