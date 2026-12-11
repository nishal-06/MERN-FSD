
const assetService = require("../service/assetServices");


const addAsset = async (req, res, next) => {
  try {
    const asset = await assetService.createAsset(req.body);

    res.status(201).json({
      success: true,
      message: "Asset created successfully",
      data: asset,
    });
  } catch (error) {
    next(error);
  }
};


const getAllAssets = async (req, res, next) => {
  try {
    const assets = await assetService.fetchAllAssets();

    res.status(200).json({
      success: true,
      count: assets.length,
      data: assets,
    });
  } catch (error) {
    next(error);
  }
};


const getAnAsset = async (req, res, next) => {
  try {
    const asset = await assetService.fetchAssetById(req.params.id);

    res.status(200).json({
      success: true,
      data: asset,
    });
  } catch (error) {
    next(error);
  }
};


const updateAsset = async (req, res, next) => {
  try {
    const updatedAsset = await assetService.modifyAssetById(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Asset updated successfully",
      data: updatedAsset,
    });
  } catch (error) {
    next(error);
  }
};


const deleteAsset = async (req, res, next) => {
  try {
    await assetService.removeAssetById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Asset deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addAsset,
  getAllAssets,
  getAnAsset,
  updateAsset,
  deleteAsset,
};
