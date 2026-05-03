const {AdminModel, UserModel, ReportModel} = require('../models/MySchema');

const createReport = async (req, res) => {
  try {
    const report = await ReportModel.create(req.body);
    res.status(201).json(report);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getReports = async (req, res) => {
  try {
    const reports = await ReportModel.find({});
    res.status(200).json(reports);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getReportById = async (req, res) => {
  try {
    const { id } = req.params;
    const report = await ReportModel.findById(id);
    res.status(200).json(report);
  } catch (err) {
    res.status(500).json(err);
  }
};

const updateReport = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedReport = await ReportModel.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedReport);
  } catch (err) {
    res.status(500).json(err);
  }
};

const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await ReportModel.findByIdAndDelete(id);
    res.status(200).json(deleted);
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  createReport,
  getReports,
  getReportById,
  updateReport,
  deleteReport,
};