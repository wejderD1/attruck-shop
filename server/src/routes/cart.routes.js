const express = require("express");
const router = express.Router();
const {
  addToCartController,
  getCartController,
  removeFromCartController,
  removeAllCartController,
  decrementQuantityController,
  incrementQuantityController,
} = require("../controllers/cart.controller");
const { protect } = require("../middleware/auth.middleware");

router.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

router.post("/add", protect, addToCartController);
router.get("/", protect, getCartController);
router.delete("/remove", protect, removeFromCartController);
router.delete("/remove-all", protect, removeAllCartController);
router.post('/increment', protect, incrementQuantityController);
router.post('/decrement', protect, decrementQuantityController);

module.exports = router;
