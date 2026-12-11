
const mongoose = require("mongoose");
const Asset = require("../model/assetschema");

const createHttpError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

// CREATE ASSET
const createAsset = async (assetData) => {
  const asset = new Asset({
    name: assetData.name,
    type: assetData.type,
  });

  return await asset.save();
};

// GET ALL ASSETS
const fetchAllAssets = async () => {
  return await Asset.find()
    .populate("assignedTo", "name email");
};

// GET ASSET BY ID
const fetchAssetById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid asset ID format");
  }

  const asset = await Asset.findById(id)
    .populate("assignedTo", "name email");

  if (!asset) {
    throw createHttpError(404, "Asset not found");
  }

  return asset;
};

// UPDATE ASSET
const modifyAssetById = async (id, updateData) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid asset ID format");
  }

  if (!updateData || Object.keys(updateData).length === 0) {
    throw createHttpError(400, "Request body cannot be empty");
  }

  const allowedFields = ["name", "type"];
  const updates = {};

  Object.keys(updateData).forEach((key) => {
    if (allowedFields.includes(key)) {
      updates[key] = updateData[key];
    }
  });

  if (Object.keys(updates).length === 0) {
    throw createHttpError(400, "No valid fields to update");
  }

  const asset = await Asset.findByIdAndUpdate(
    id,
    updates,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!asset) {
    throw createHttpError(404, "Asset not found");
  }

  return asset;
};

// DELETE ASSET
const removeAssetById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid asset ID format");
  }

  const asset = await Asset.findById(id);

  if (!asset) {
    throw createHttpError(404, "Asset not found");
  }

  if (asset.status === "Assigned" || asset.assignedTo) {
    throw createHttpError(
      400,
      "Cannot delete an assigned asset"
    );
  }

  await Asset.findByIdAndDelete(id);

  return asset;
};

module.exports = {
  createAsset,
  fetchAllAssets,
  fetchAssetById,
  modifyAssetById,
  removeAssetById,
};
