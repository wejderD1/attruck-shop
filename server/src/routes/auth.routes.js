const express = require("express");
const router = express.Router();

const {
  loginUser,
  registerUser,
  confirmEmail,
  forgotPassword,
  resetPassword,
  refreshTokenHandler,
  logoutUser
} = require("../controllers/auth.controller");

const { registerValidation } = require('../middleware/validation.middleware');

// === Email ===
router.post("/register", registerValidation, registerUser);
router.get("/confirm/:token/:email", confirmEmail);

// === AUTH ===
router.post("/login", loginUser);
router.post("/logout", logoutUser);

// === Password ===
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

// === Refresh token ===
router.post("/refresh-token", refreshTokenHandler)

module.exports = router;
