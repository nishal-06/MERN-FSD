const Request = require('../model/requestSchema');
const { AppError } = require('../middleware/errorMiddleware');

const EDITABLE = ['loanType', 'amount', 'tenureMonths', 'purpose'];
const USER_FIELDS = ['user', 'name email role'];
const REVIEWER_FIELDS = ['reviewedBy', 'name email'];

const findRequest = async (id) => {
  if (!/^[a-f\d]{24}$/i.test(id)) throw new AppError(400, 'Invalid request id');
  const request = await Request.findById(id);
  if (!request) throw new AppError(404, 'Request not found');
  return request;
};

const ensurePending = (request) => {
  if (request.status !== 'PENDING') {
    throw new AppError(409, `Request is already ${request.status} and cannot be changed`);
  }
};

const findOwnPending = async (id, user) => {
  const request = await findRequest(id);
  if (!request.user.equals(user._id)) {
    throw new AppError(403, 'Access denied: only the owner can edit or cancel this request');
  }
  ensurePending(request);
  return request;
};

exports.create = (body = {}, user) => {
  const data = Object.fromEntries(EDITABLE.map((key) => [key, body[key]]));
  return Request.create({ ...data, user: user._id });
};

exports.getMine = (user) => Request.find({ user: user._id });

exports.getAll = () => Request.find().populate(...USER_FIELDS);

exports.getOne = async (id, user) => {
  const request = await findRequest(id);
  if (user.role !== 'ADMIN' && !request.user.equals(user._id)) {
    throw new AppError(403, 'Access denied: you can only access your own requests');
  }
  return request.populate([
    { path: USER_FIELDS[0], select: USER_FIELDS[1] },
    { path: REVIEWER_FIELDS[0], select: REVIEWER_FIELDS[1] },
  ]);
};

exports.update = async (id, body = {}, user) => {
  const request = await findOwnPending(id, user);
  const keys = Object.keys(body);
  if (!keys.length) throw new AppError(400, 'No fields provided to update');
  if (keys.some((key) => !EDITABLE.includes(key))) {
    throw new AppError(400, 'Only loanType, amount, tenureMonths and purpose can be edited');
  }
  request.set(body);
  return request.save();
};

exports.cancel = async (id, user) => {
  const request = await findOwnPending(id, user);
  request.status = 'CANCELLED';
  return request.save();
};

exports.decide = async (id, body = {}, admin) => {
  const request = await findRequest(id);
  ensurePending(request);
  const { status, remarks } = body;
  if (!['APPROVED', 'REJECTED'].includes(status)) {
    throw new AppError(400, 'Status must be APPROVED or REJECTED');
  }
  if (status === 'REJECTED' && (typeof remarks !== 'string' || !remarks.trim())) {
    throw new AppError(400, 'Remarks are required when rejecting a request');
  }
  request.set({ status, remarks, reviewedBy: admin._id, reviewedAt: new Date() });
  return request.save();
};
