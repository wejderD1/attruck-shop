const express = require("express");
const router = express.Router();
const {
  createOrder,
  getOrder,
  updateOrder,
  deleteOrder,
  getOrderStatus,
  getMartexCart,
  placeOrderOnMartex
} = require("../controllers/order.controller");
const { protect } = require("../middleware/auth.middleware");

router.post("/create", protect, createOrder);
router.get("/status", protect, getOrderStatus);
router.get("/:id", protect, getOrder);
router.put("/:id", protect, updateOrder);
router.delete("/:id", protect, deleteOrder);
router.get("/martex/cart", getMartexCart);
router.post('/:orderId/placeOnMartex', placeOrderOnMartex);

module.exports = router;
