const express = require("express");
const {
  createUser,
  getUsers,
  getUserByUsername,
} = require("../controllers/userController");
const userAuth = require("../middleware/userAuth");

const router = express.Router();

router.post("/", createUser);
router.get("/", userAuth, getUsers);
router.get("/search", userAuth, getUserByUsername); // /user/search?username=abc

module.exports = router;