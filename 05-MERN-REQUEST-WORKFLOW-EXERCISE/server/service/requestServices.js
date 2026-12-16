const mongoose = require("mongoose");
const Request = require("../model/requestSchema");
const { AppError } = require("../middleware/errorMiddleware");

const EDITABLE = ["loanType", "amount", "tenureMonths", "purpose"];
const notDeleted = { isDeleted: { $ne: true } };

const populate = (query) =>
  query.populate("user", "name email role").populate("reviewedBy", "name email");

// Checks 3 to 5: valid id, exists, visible to this user
const findVisible = async (id, user) => {
  if (!mongoose.isValidObjectId(id)) throw new AppError(400, "Invalid request id");
  const doc = await Request.findOne({ _id: id, ...notDeleted });
  if (!doc || (user.role === "ADMIN" && doc.status === "DRAFT"))
    throw new AppError(404, "Request not found");
  return doc;
};

// Checks 3 to 7 for owner-only actions
const findForOwner = async (id, user, status, message) => {
  const doc = await findVisible(id, user);
  if (!doc.user.equals(user._id))
    throw new AppError(403, "Access denied: only the owner can edit, submit, cancel or discard this request");
  if (doc.status !== status) throw new AppError(409, message);
  return doc;
};

// Saves only if the status has not changed since it was read
const saveIfUnchanged = async (doc, changes, message) => {
  doc.$where = { status: doc.status, ...notDeleted };
  doc.set(changes);
  try {
    return await doc.save();
  } catch (err) {
    if (err.name === "DocumentNotFoundError") throw new AppError(409, message);
    throw err;
  }
};

exports.create = (body, user) => {
  const data = Object.fromEntries(EDITABLE.map((key) => [key, body[key]]));
  return Request.create({ ...data, user: user._id });
};

exports.listMine = (user) =>
  populate(Request.find({ user: user._id, ...notDeleted }).sort({ createdAt: -1 }));

exports.listAll = () =>
  populate(Request.find({ status: { $ne: "DRAFT" }, ...notDeleted }).sort({ createdAt: -1 }));

exports.getOne = async (id, user) => {
  const doc = await findVisible(id, user);
  if (user.role !== "ADMIN" && !doc.user.equals(user._id))
    throw new AppError(403, "Access denied: you can only access your own requests");
  return doc.populate([
    { path: "user", select: "name email role" },
    { path: "reviewedBy", select: "name email" },
  ]);
};

exports.edit = async (id, body, user) => {
  const message = "Only DRAFT requests can be edited";
  const doc = await findForOwner(id, user, "DRAFT", message);
  const keys = Object.keys(body);
  if (!keys.length) throw new AppError(400, "No fields provided to update");
  if (keys.some((key) => !EDITABLE.includes(key)))
    throw new AppError(400, "Only loanType, amount, tenureMonths and purpose can be edited");
  return saveIfUnchanged(doc, body, message);
};

exports.submit = async (id, user) => {
  const message = "Only DRAFT requests can be submitted";
  const doc = await findForOwner(id, user, "DRAFT", message);
  return saveIfUnchanged(doc, { status: "PENDING", submittedAt: new Date() }, message);
};

exports.discard = async (id, user) => {
  const message = "Only DRAFT requests can be discarded";
  const doc = await findForOwner(id, user, "DRAFT", message);
  return saveIfUnchanged(doc, { isDeleted: true, deletedAt: new Date() }, message);
};

exports.cancel = async (id, user) => {
  const message = "Only PENDING requests can be cancelled";
  const doc = await findForOwner(id, user, "PENDING", message);
  return saveIfUnchanged(doc, { status: "CANCELLED" }, message);
};

exports.decide = async (id, body, user) => {
  const message = "Only PENDING requests can be approved or rejected";
  const doc = await findVisible(id, user);
  if (doc.status !== "PENDING") throw new AppError(409, message);

  const { status, remarks } = body;
  if (!["APPROVED", "REJECTED"].includes(status))
    throw new AppError(400, "Status must be APPROVED or REJECTED");
  const text = typeof remarks === "string" ? remarks.trim() : "";
  if (status === "REJECTED" && !text)
    throw new AppError(400, "Remarks are required when rejecting a request");

  return saveIfUnchanged(doc, {
    status, reviewedBy: user._id, reviewedAt: new Date(), ...(text && { remarks: text }),
  }, message);
};
