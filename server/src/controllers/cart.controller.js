const { readCollection, writeCollection, generateId } = require("../utils/jsonDb");
const { logger } = require("../utils/logger");

function getOrCreateCart(carts, userId) {
  let cart = carts.find((c) => c.userId === userId);
  if (!cart) {
    const now = new Date().toISOString();
    cart = {
      _id: generateId(),
      userId,
      items: [],
      createdAt: now,
      updatedAt: now,
    };
    carts.push(cart);
  }
  return cart;
}

const getCartController = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const carts = readCollection("carts");
    const cart = carts.find((c) => c.userId === userId) || { userId, items: [] };
    res.status(200).json({ success: true, cart });
  } catch (error) {
    logger.error(`Error in getCartController: ${error.message}`);
    next(error);
  }
};

const addToCartController = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { itemId, quantity = 1 } = req.body;
    const qty = Number.parseInt(quantity, 10);

    if (!itemId || !Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({ error: "Nieprawidłowe dane produktu lub ilość" });
    }

    const products = readCollection("products");
    const product = products.find((p) => p.item === itemId);
    if (!product) {
      return res.status(404).json({ error: "Produkt nie znaleziony" });
    }

    if (product.stock < qty) {
      return res
        .status(400)
        .json({ error: `Niewystarczające zapasy. Dostępne: ${product.stock}` });
    }

    const carts = readCollection("carts");
    const cart = getOrCreateCart(carts, userId);
    const existing = cart.items.find((i) => i.itemId === itemId);

    if (existing) {
      const nextQty = existing.quantity + qty;
      if (nextQty > product.stock) {
        return res
          .status(400)
          .json({ error: `Przekroczono dostępny stan: ${product.stock}` });
      }
      existing.quantity = nextQty;
    } else {
      cart.items.push({
        itemId: product.item,
        quantity: qty,
        price: product.price,
        currency: product.currency || "PLN",
        name: product.name,
        brand: product.brand || "Brak marki",
        picUrl: product.picUrl || [],
      });
    }

    cart.updatedAt = new Date().toISOString();
    writeCollection("carts", carts);

    res.status(200).json({ success: true, cart });
  } catch (error) {
    logger.error(`Error in addToCartController: ${error.message}`);
    next(error);
  }
};

const removeFromCartController = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { itemId } = req.body;
    const carts = readCollection("carts");
    const cart = getOrCreateCart(carts, userId);

    cart.items = cart.items.filter((i) => i.itemId !== itemId);
    cart.updatedAt = new Date().toISOString();
    writeCollection("carts", carts);

    res.status(200).json({ success: true, cart });
  } catch (error) {
    logger.error(`Error in removeFromCartController: ${error.message}`);
    next(error);
  }
};

const removeAllCartController = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const carts = readCollection("carts");
    const cart = getOrCreateCart(carts, userId);

    cart.items = [];
    cart.updatedAt = new Date().toISOString();
    writeCollection("carts", carts);

    res.status(200).json({ success: true, cart });
  } catch (error) {
    logger.error(`Error in removeAllCartController: ${error.message}`);
    next(error);
  }
};

const incrementQuantityController = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { itemId } = req.body;
    const carts = readCollection("carts");
    const products = readCollection("products");
    const cart = getOrCreateCart(carts, userId);

    const item = cart.items.find((i) => i.itemId === itemId);
    if (!item) {
      return res.status(404).json({ error: "Produkt nie znajduje się w koszyku" });
    }

    const product = products.find((p) => p.item === itemId);
    const maxStock = product ? product.stock : 999;
    if (item.quantity + 1 > maxStock) {
      return res
        .status(400)
        .json({ error: `Maksymalna dostępna ilość: ${maxStock}` });
    }

    item.quantity += 1;
    cart.updatedAt = new Date().toISOString();
    writeCollection("carts", carts);

    res.status(200).json({ success: true, cart });
  } catch (error) {
    logger.error(`Error in incrementQuantityController: ${error.message}`);
    next(error);
  }
};

const decrementQuantityController = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { itemId } = req.body;
    const carts = readCollection("carts");
    const cart = getOrCreateCart(carts, userId);

    const item = cart.items.find((i) => i.itemId === itemId);
    if (!item) {
      return res.status(404).json({ error: "Produkt nie znajduje się w koszyku" });
    }

    if (item.quantity <= 1) {
      cart.items = cart.items.filter((i) => i.itemId !== itemId);
    } else {
      item.quantity -= 1;
    }

    cart.updatedAt = new Date().toISOString();
    writeCollection("carts", carts);

    res.status(200).json({ success: true, cart });
  } catch (error) {
    logger.error(`Error in decrementQuantityController: ${error.message}`);
    next(error);
  }
};

module.exports = {
  addToCartController,
  getCartController,
  removeFromCartController,
  removeAllCartController,
  incrementQuantityController,
  decrementQuantityController,
};
