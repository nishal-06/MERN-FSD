
const mongoose = require("mongoose");

const AssetRequest = require("../model/assetrequestschema");
const Asset = require("../model/assetschema");
const User = require("../model/userSchema");

const createHttpError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};


const createAssetRequest = async (requestData) => {
  const { asset, user, requestedBy } = requestData;

  if (
    !mongoose.isValidObjectId(asset) ||
    !mongoose.isValidObjectId(user)
  ) {
    throw createHttpError(400, "Invalid asset or user ID");
  }

  const existingUser = await User.findById(user);

  if (!existingUser) {
    throw createHttpError(404, "User not found");
  }

  const updatedAsset = await Asset.findOneAndUpdate(
    { _id: asset, status: "Available", assignedTo: null },
    { $set: { status: "Requested" } },
    { new: true }
  );

  if (!updatedAsset) {
    throw createHttpError(400, "Asset is not available");
  }

  try {
    const request = new AssetRequest({
      asset,
      user,
      requestedBy,
    });

    return await request.save();
  } catch (error) {
    await Asset.findByIdAndUpdate(asset, {
      $set: { status: "Available" },
    });

    throw error;
  }
};


const fetchAllAssetRequests = async () => {
  return await AssetRequest.find()
    .populate("asset")
    .populate("user", "name email")
    .populate("assignedBy", "name email");
};


const fetchAssetRequestById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid request ID");
  }

  const request = await AssetRequest.findById(id)
    .populate("asset")
    .populate("user", "name email")
    .populate("assignedBy", "name email");

  if (!request) {
    throw createHttpError(404, "Asset request not found");
  }

  return request;
};


const approveAssetRequest = async (id, adminId) => {
  if (
    !mongoose.isValidObjectId(id) ||
    !mongoose.isValidObjectId(adminId)
  ) {
    throw createHttpError(400, "Invalid request or admin ID");
  }

  const request = await AssetRequest.findById(id);

  if (!request) {
    throw createHttpError(404, "Request not found");
  }

  if (request.status !== "Pending") {
    throw createHttpError(400, "Request is not pending");
  }

  const asset = await Asset.findOneAndUpdate(
    { _id: request.asset, status: "Requested" },
    {
      $set: {
        status: "Assigned",
        assignedTo: request.user,
        assignedAt: new Date(),
      },
    },
    { new: true }
  );

  if (!asset) {
    throw createHttpError(400, "Asset cannot be assigned");
  }

  request.status = "Assigned";
  request.assignedBy = adminId;
  request.assignedAt = new Date();

  return await request.save();
};


const rejectAssetRequest = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid request ID");
  }

  const request = await AssetRequest.findById(id);

  if (!request) {
    throw createHttpError(404, "Request not found");
  }

  if (request.status !== "Pending") {
    throw createHttpError(400, "Only pending requests can be rejected");
  }

  await Asset.findOneAndUpdate(
    { _id: request.asset, status: "Requested" },
    { $set: { status: "Available" } }
  );

  request.status = "Rejected";

  return await request.save();
};


const returnAsset = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid request ID");
  }

  const request = await AssetRequest.findById(id);

  if (!request) {
    throw createHttpError(404, "Request not found");
  }

  if (request.status !== "Assigned") {
    throw createHttpError(400, "Asset is not currently assigned");
  }

  const asset = await Asset.findOneAndUpdate(
    {
      _id: request.asset,
      status: "Assigned",
      assignedTo: request.user,
    },
    {
      $set: {
        status: "Available",
        assignedTo: null,
        assignedAt: null,
      },
    },
    { new: true }
  );

  if (!asset) {
    throw createHttpError(400, "Asset could not be returned");
  }

  request.status = "Returned";
  request.returnedAt = new Date();

  return await request.save();
};


module.exports = {
  createAssetRequest,
  fetchAllAssetRequests,
  fetchAssetRequestById,
  approveAssetRequest,
  rejectAssetRequest,
  returnAsset,
};
