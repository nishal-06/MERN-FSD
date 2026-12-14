const userServices = require('../service/userServices');

exports.getUsers = async (req, res) => {
  const users = await userServices.getUsers();
  res.json({ success: true, message: 'Users fetched successfully', count: users.length, data: users });
};

exports.getUser = async (req, res) => {
  const user = await userServices.getUser(req.params.id);
  res.json({ success: true, message: 'User fetched successfully', data: user });
};

exports.getUserRequests = async (req, res) => {
  const data = await userServices.getUserRequests(req.params.id);
  res.json({ success: true, message: 'Requests fetched successfully', count: data.length, data });
};

exports.deleteUser = async (req, res) => {
  const deletedRequests = await userServices.deleteUser(req.params.id);
  res.json({ success: true, message: 'User and their requests deleted successfully', deletedRequests });
};
