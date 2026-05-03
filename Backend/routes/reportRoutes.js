const express = require("express");
const {
  createReport,
  getReports,
  getReportById,
  updateReport,
  deleteReport,
} = require("../controllers/reportController");
const userAuth = require("../middleware/userAuth");

const router = express.Router();

router.post("/", userAuth, createReport);
router.get("/", userAuth, getReports);
router.get("/:id", userAuth, getReportById);
router.put("/:id", userAuth, updateReport);
router.delete("/:id", userAuth, deleteReport);

module.exports = router;