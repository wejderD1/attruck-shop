const { readCollection, writeCollection, generateId } = require("../utils/jsonDb");
const { logger } = require("../utils/logger");

const createPayment = async (req, res) => {
  try {
    const { orderId } = req.body;
    const orders = readCollection("orders");
    const order = orders.find((o) => o._id === orderId);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    const now = new Date().toISOString();
    order.status = "confirmed";
    order.updatedAt = now;
    writeCollection("orders", orders);

    // Record simulated transaction
    const transactions = readCollection("transactions");
    transactions.push({
      _id: generateId(),
      userId: req.user._id,
      orderId: order._id,
      amount: order.totalAmount,
      currency: "PLN",
      paymentMethod: order.paymentMethod === "blik" ? "BLIK" : "przelew",
      status: "completed",
      transactionId: `DEMO-${String(order.paymentMethod || "P24").toUpperCase()}-${Date.now()}`,
      createdAt: now,
    });
    writeCollection("transactions", transactions);

    // Clear user's cart upon simulated payment success
    const carts = readCollection("carts");
    const cart = carts.find((c) => c.userId === req.user._id);
    if (cart) {
      cart.items = [];
      cart.updatedAt = now;
      writeCollection("carts", carts);
    }

    logger.info(`[DEMO] Simulated ${order.paymentMethod} payment for order ${order._id}`);

    res.json({
      redirectUrl: `/order/success?order=${order._id}`,
      demoPayment: true,
    });
  } catch (err) {
    logger.error("Error in createPayment:", err.message);
    res.status(500).json({ error: "Payment init failed" });
  }
};

const paymentStatus = async (req, res) => {
  try {
    const { sessionId } = req.body || {};
    const orderIdFromSession = String(sessionId || "").split("_")[0];
    if (orderIdFromSession) {
      const orders = readCollection("orders");
      const order = orders.find((o) => o._id === orderIdFromSession);
      if (order) {
        order.status = "confirmed";
        order.updatedAt = new Date().toISOString();
        writeCollection("orders", orders);
      }
    }
    res.sendStatus(200);
  } catch (err) {
    res.sendStatus(500);
  }
};

const handlePaymentFailure = async (req, res) => {
  try {
    const { orderId } = req.body;
    if (!orderId) {
      return res.status(400).json({ message: "Brak numeru zamówienia" });
    }

    const orders = readCollection("orders");
    const order = orders.find((o) => o._id === orderId);
    if (!order) {
      return res.status(404).json({ message: "Zamówienie nie znalezione" });
    }

    order.status = "cancelled";
    order.updatedAt = new Date().toISOString();
    writeCollection("orders", orders);

    res.status(200).json({ message: "Nieudana płatność" });
  } catch (error) {
    res.status(500).json({ message: "Pomyłka płatności" });
  }
};

module.exports = { createPayment, paymentStatus, handlePaymentFailure };
