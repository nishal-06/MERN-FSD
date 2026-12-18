
const express = require("express");
const router = express.Router();

const assetRequestController = require("../controller/assetRequestController");


router.post("/", assetRequestController.addAssetRequest);


router.get("/", assetRequestController.getAllAssetRequests);


router.get("/:id", assetRequestController.getAnAssetRequest);


router.patch("/:id/approve", assetRequestController.approveRequest);


router.patch("/:id/reject", assetRequestController.rejectRequest);


router.patch("/:id/return", assetRequestController.returnAssignedAsset);

module.exports = router;
