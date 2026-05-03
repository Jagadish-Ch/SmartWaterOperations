const express = require("express");
const { createAdmin, getAdmins } = require("../controllers/adminController");
const userAuth = require("../middleware/userAuth");

const router = express.Router();

router.post("/", createAdmin);
router.get("/", userAuth, getAdmins);

module.exports = router;