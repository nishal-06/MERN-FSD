
const mongoose = require("mongoose");

const assetRequestSchema = new mongoose.Schema(
  {
    asset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asset",
      required: [true, "Asset ID is required"],
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },

    status: {
      type: String,
      enum: ["Pending", "Assigned", "Returned", "Rejected", "Unassigned"],
      default: "Pending",
    },

    requestedBy: {
      type: String,
      enum: ["USER", "ADMIN"],
      required: true,
    },

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    requestedAt: {
      type: Date,
      default: Date.now,
    },

    assignedAt: {
      type: Date,
      default: null,
    },

    returnedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const AssetRequest = mongoose.model(
  "AssetRequest",
  assetRequestSchema
);

module.exports = AssetRequest;
