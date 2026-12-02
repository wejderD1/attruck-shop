const express = require("express");
const router = express.Router();
const {
  createPayment,
  paymentStatus,
  handlePaymentFailure
} = require("../controllers/payment.controller.js");
const { protect } = require("../middleware/auth.middleware");

router.post("/create", protect, createPayment);
router.post("/status", paymentStatus);
router.post('/failure', handlePaymentFailure);

module.exports = router;
