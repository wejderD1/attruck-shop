const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateUserProfile,
} = require("../controllers/user.controller");

const { protect } = require("../middleware/auth.middleware");

// Add, Update, delete user
// router.get("/profile", protect, getUserProfile);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateUserProfile);

module.exports = router;