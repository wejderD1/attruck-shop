const { readCollection, writeCollection, generateId } = require("../utils/jsonDb");
const { logger } = require("../utils/logger");

function buildOrderNumber(existingOrders) {
  const now = new Date();
  const year = String(now.getFullYear()).slice(-2);
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const datePrefix = `${year}${month}${day}`;

  const todayCount = existingOrders.filter((o) =>
    String(o.orderNumber || "").startsWith(datePrefix)
  ).length;

  return `${datePrefix}-${String(todayCount + 1).padStart(3, "0")}`;
}

const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { items, totalAmount, shippingInfo, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Brak produktów w zamówieniu" });
    }

    const numericTotal = Number(totalAmount);
    if (!numericTotal || numericTotal <= 0) {
      return res.status(400).json({ message: "Nieprawidłowa kwota zamówienia" });
    }

    if (!shippingInfo) {
      return res.status(400).json({ message: "Brak informacji o dostawie" });
    }

    const orders = readCollection("orders");
    const now = new Date().toISOString();

    const order = {
      _id: generateId(),
      userId,
      orderNumber: buildOrderNumber(orders),
      items,
      shippingInfo,
      paymentMethod,
      totalAmount: numericTotal,
      status: paymentMethod === "cod" ? "confirmed" : "pending",
      createdAt: now,
      updatedAt: now,
    };

    orders.push(order);
    writeCollection("orders", orders);

    // Save shipping address to user profile if requested
    if (shippingInfo.saveAddress) {
      const users = readCollection("users");
      const user = users.find((u) => u._id === userId);
      if (user) {
        user.adress = {
          postalCode: shippingInfo.code || "",
          voivodeship: shippingInfo.state || "",
          city: shippingInfo.city || "",
          street: shippingInfo.street || "",
          apt: shippingInfo.apt || "",
        };
        if (shippingInfo.phone) user.phone = shippingInfo.phone;
        user.updatedAt = now;
        writeCollection("users", users);
      }
    }

    // Clear cart immediately for COD orders
    if (paymentMethod === "cod") {
      const carts = readCollection("carts");
      const cart = carts.find((c) => c.userId === userId);
      if (cart) {
        cart.items = [];
        cart.updatedAt = now;
        writeCollection("carts", carts);
      }
    }

    logger.info(`[DEMO] Created order ${order.orderNumber} (${order._id})`);
    res.status(201).json({ message: "Zamówienie złożone pomyślnie", order });
  } catch (error) {
    logger.error("Error creating order:", error);
    res.status(500).json({ message: "Błąd podczas tworzenia zamówienia" });
  }
};

const getOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const orders = readCollection("orders");
    const order = orders.find((o) => o._id === orderId);

    if (!order) {
      return res.status(404).json({ message: "Zamówienie nie znalezione" });
    }

    if (order.userId !== req.user._id) {
      return res.status(403).json({ message: "Brak dostępu do zamówienia" });
    }

    const users = readCollection("users");
    const user = users.find((u) => u._id === order.userId);

    res.status(200).json({
      ...order,
      userId: user
        ? { _id: user._id, imieNazwisko: user.imieNazwisko, email: user.email }
        : order.userId,
    });
  } catch (error) {
    logger.error("Error getting order:", error);
    res.status(500).json({ message: "Błąd podczas pobierania zamówienia" });
  }
};

const updateOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;
    const orders = readCollection("orders");
    const order = orders.find((o) => o._id === orderId);

    if (!order) {
      return res.status(404).json({ message: "Zamówienie nie znalezione" });
    }

    order.status = status;
    order.updatedAt = new Date().toISOString();
    writeCollection("orders", orders);

    res.status(200).json({ message: "Status zamówienia zaktualizowany", order });
  } catch (error) {
    logger.error("Error updating order:", error);
    res.status(500).json({ message: "Błąd podczas aktualizacji zamówienia" });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const orders = readCollection("orders");
    const index = orders.findIndex((o) => o._id === orderId);

    if (index === -1) {
      return res.status(404).json({ message: "Zamówienie nie znalezione" });
    }

    orders.splice(index, 1);
    writeCollection("orders", orders);

    res.status(200).json({ message: "Zamówienie usunięte" });
  } catch (error) {
    logger.error("Error deleting order:", error);
    res.status(500).json({ message: "Błąd podczas usuwania zamówienia" });
  }
};

const getOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.query;
    const orders = readCollection("orders");
    const order = orders.find((o) => o._id === orderId);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ status: order.status });
  } catch (err) {
    res.status(500).json({ error: "Error fetching order status" });
  }
};

const placeOrderOnMartex = async (req, res) => {
  const orders = readCollection("orders");
  const order = orders.find((o) => o._id === req.params.orderId);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = "confirmed";
  order.updatedAt = new Date().toISOString();
  writeCollection("orders", orders);

  res.status(200).json({
    message: "Order confirmed in offline demo mode",
    data: { OrderItemResult: true, orderNumber: order.orderNumber },
  });
};

const getMartexCart = async (_req, res) => {
  res.status(200).json({
    message: "Cart retrieved successfully (offline demo mode)",
    cart: [],
  });
};

module.exports = {
  createOrder,
  getOrder,
  updateOrder,
  deleteOrder,
  getOrderStatus,
  placeOrderOnMartex,
  getMartexCart,
};
