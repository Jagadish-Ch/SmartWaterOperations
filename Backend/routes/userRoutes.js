const express = require("express");
const {
  createUser,
  getUsers,
  getUserByUsername,
} = require("../controllers/userController");

const router = express.Router();

router.post("/", createUser);
router.get("/", getUsers);
router.get("/search", getUserByUsername); // /user/search?username=abc

module.exports = router;