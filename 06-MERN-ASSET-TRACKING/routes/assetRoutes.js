
const express = require("express");
const router = express.Router();

const assetController = require("../controller/assetController");


router.post("/", assetController.addAsset);


router.get("/", assetController.getAllAssets);


router.get("/:id", assetController.getAnAsset);


router.put("/:id", assetController.updateAsset);


router.delete("/:id", assetController.deleteAsset);

module.exports = router;
