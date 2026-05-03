const {AdminModel, UserModel, ReportModel} = require('../models/MySchema');

const createAdmin = async (req, res) => {
  try {
    const admin = await AdminModel.create(req.body);
    res.status(201).json(admin);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getAdmins = async (req, res) => {
  try {
    const admins = await AdminModel.find({});
    res.status(200).json(admins);
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  createAdmin,
  getAdmins,
};