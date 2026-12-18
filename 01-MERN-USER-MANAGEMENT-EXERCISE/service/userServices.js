const mongoose = require("mongoose");
const User = require("../model/userSchema");

const ALLOWED_UPDATE_FIELDS = ["name", "email", "password", "age", "role"];

const createHttpError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const assertValidId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user ID format");
  }
};

const createUser = async (data) => {
  const { name, email, password, age, role } = data || {};
  const user = new User({ name, email, password, age, role });
  return await user.save(); // validators run, then the pre-save hook hashes the password
};

const fetchAllUsers = async () => {
  return await User.find();
};

const fetchUserById = async (id) => {
  assertValidId(id);
  const user = await User.findById(id);
  if (!user) throw createHttpError(404, "User not found");
  return user;
};

const modifyUserById = async (id, data) => {
  assertValidId(id);

  const updates = {};
  ALLOWED_UPDATE_FIELDS.forEach((field) => {
    if (data && data[field] !== undefined) updates[field] = data[field];
  });

  if (Object.keys(updates).length === 0) {
    throw createHttpError(400, "Request body cannot be empty");
  }

  const user = await User.findById(id);
  if (!user) throw createHttpError(404, "User not found");

  // Assign only the fields that were sent; save() validates them and re-hashes a new password.
  user.set(updates);
  return await user.save();
};

const removeUserById = async (id) => {
  assertValidId(id);
  const deleted = await User.findByIdAndDelete(id);
  if (!deleted) throw createHttpError(404, "User not found");
  return deleted;
};

module.exports = { createUser, fetchAllUsers, fetchUserById, modifyUserById, removeUserById };
