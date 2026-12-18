
const assetRequestService = require("../service/assetRequestServices");


const addAssetRequest = async (req, res, next) => {
  try {
    const request = await assetRequestService.createAssetRequest(req.body);

    res.status(201).json({
      success: true,
      message: "Asset request created successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};


const getAllAssetRequests = async (req, res, next) => {
  try {
    const requests = await assetRequestService.fetchAllAssetRequests();

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};


const getAnAssetRequest = async (req, res, next) => {
  try {
    const request = await assetRequestService.fetchAssetRequestById(
      req.params.id
    );

    res.status(200).json({
      success: true,
      data: request,
    });
  } catch (error) {
    next(error);
  }
};


const approveRequest = async (req, res, next) => {
  try {
    const request = await assetRequestService.approveAssetRequest(
      req.params.id,
      req.body.adminId
    );

    res.status(200).json({
      success: true,
      message: "Asset request approved successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};


const rejectRequest = async (req, res, next) => {
  try {
    const request = await assetRequestService.rejectAssetRequest(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Asset request rejected successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};


const returnAssignedAsset = async (req, res, next) => {
  try {
    const request = await assetRequestService.returnAsset(req.params.id);

    res.status(200).json({
      success: true,
      message: "Asset returned successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addAssetRequest,
  getAllAssetRequests,
  getAnAssetRequest,
  approveRequest,
  rejectRequest,
  returnAssignedAsset,
};
