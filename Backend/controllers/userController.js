const {AdminModel, UserModel, ReportModel} = require('../models/MySchema');

const createUser = async (req, res) => {
  try {
    const user = await UserModel.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await UserModel.find({});
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getUserByUsername = async (req, res) => {
  try {
    const { username } = req.query; // ✅ correct way
    const user = await UserModel.find({ username });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserByUsername,
};