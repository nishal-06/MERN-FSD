const service = require("../service/requestServices");

const send = (res, message, data, status = 200) =>
  res.status(status).json({ success: true, message, data });
const sendList = (res, data) =>
  res.json({ success: true, message: "Requests fetched successfully", count: data.length, data });

exports.create = async (req, res) =>
  send(res, "Draft created successfully", await service.create(req.body || {}, req.user), 201);
exports.listMine = async (req, res) => sendList(res, await service.listMine(req.user));
exports.listAll = async (req, res) => sendList(res, await service.listAll());
exports.getOne = async (req, res) =>
  send(res, "Request fetched successfully", await service.getOne(req.params.id, req.user));
exports.edit = async (req, res) =>
  send(res, "Draft updated successfully", await service.edit(req.params.id, req.body || {}, req.user));
exports.submit = async (req, res) =>
  send(res, "Request submitted successfully", await service.submit(req.params.id, req.user));
exports.discard = async (req, res) =>
  send(res, "Draft discarded successfully", await service.discard(req.params.id, req.user));
exports.cancel = async (req, res) =>
  send(res, "Request cancelled successfully", await service.cancel(req.params.id, req.user));
exports.decide = async (req, res) => {
  const data = await service.decide(req.params.id, req.body || {}, req.user);
  send(res, `Request ${data.status.toLowerCase()} successfully`, data);
};
