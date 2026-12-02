const express = require("express");
const { readCollection } = require("../utils/jsonDb");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

// GET /api/martex/groups
router.get("/groups", (_req, res) => {
  const groups = readCollection("groups");
  res.status(200).json({ success: true, data: groups });
});

// GET /api/martex/search-groups?query=...
router.get("/search-groups", (req, res) => {
  const q = String(req.query.query || "").trim().toLowerCase();
  const groups = readCollection("groups").filter(
    (g) =>
      !q ||
      g.groupCode.toLowerCase().includes(q) ||
      g.groupName.toLowerCase().includes(q)
  );
  res.status(200).json({ success: true, groups });
});

// POST /api/martex/group-items
router.post("/group-items", protect, (req, res) => {
  const { groupCode } = req.body || {};
  const products = readCollection("products").filter(
    (p) => !groupCode || p.group === groupCode
  );
  res.status(200).json({ success: true, data: products });
});

// GET /api/martex/new-products
router.get("/new-products", (_req, res) => {
  const products = readCollection("products")
    .filter((p) => Number(p.stock) > 0)
    .slice(0, 10);
  res.status(200).json({ success: true, data: products });
});

// POST /api/martex/products
router.post("/products", (req, res) => {
  const codes = Array.isArray(req.body?.codes) ? req.body.codes : [];
  const products = readCollection("products").filter((p) =>
    codes.includes(p.item)
  );
  res.status(200).json({ success: true, data: products });
});

// GET /api/martex/product/:itemCode
router.get("/product/:itemCode", (req, res) => {
  const itemCode = String(req.params.itemCode || "").toLowerCase();
  const product = readCollection("products").find(
    (p) => String(p.item || "").toLowerCase() === itemCode
  );
  if (!product) {
    return res.status(404).json({ success: false, message: "Produkt nie znaleziony" });
  }
  res.status(200).json({ success: true, data: product });
});

module.exports = router;
