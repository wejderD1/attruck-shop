const express = require("express");
const { readCollection } = require("../utils/jsonDb");

const router = express.Router();

// GET /api/local/products/by-group?groupCodes=TEX,STEI
router.get("/products/by-group", (req, res) => {
  const raw = req.query.groupCodes || "";
  const groupCodes = String(raw)
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);

  if (!groupCodes.length) {
    return res.status(400).json({ error: "groupCodes is required" });
  }

  const products = readCollection("products").filter(
    (p) =>
      groupCodes.includes(String(p.group || "").toUpperCase()) &&
      Number(p.price) > 0 &&
      Number(p.stock) > 0
  );

  res.json(products);
});

// GET /api/local/search?name=...&limit=800
router.get("/search", (req, res) => {
  const q = String(req.query.name || "").trim();
  const limit = Math.min(parseInt(req.query.limit, 10) || 50, 800);

  if (!q) return res.json([]);

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const products = readCollection("products").filter((p) => {
    if (Number(p.price) <= 0 || Number(p.stock) <= 0) return false;
    const haystack = `${p.name || ""} ${p.brand || ""} ${p.producer || ""} ${p.item || ""}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });

  products.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  res.json(products.slice(0, limit));
});

// GET /api/local/products/by-itemOe?itemOe=12345&limit=50
router.get("/products/by-itemOe", (req, res) => {
  const itemOe = String(req.query.itemOe || "").trim().toLowerCase();
  const limit = Math.min(parseInt(req.query.limit, 10) || 50, 800);

  if (!itemOe) return res.json([]);

  const products = readCollection("products")
    .filter(
      (p) =>
        Number(p.price) > 0 &&
        String(p.itemOe || "").toLowerCase().includes(itemOe)
    )
    .slice(0, limit);

  res.json(products);
});

// GET /api/local/products/by-itemOes?itemOe=12345;67890;1109AQ
router.get("/products/by-itemOes", (req, res) => {
  const itemOe = String(req.query.itemOe || "").trim();
  if (!itemOe) return res.json([]);

  const uniqueSet = new Set(
    itemOe
      .split(";")
      .map((oe) => oe.replace(/\s+/g, "").toLowerCase())
      .filter(Boolean)
  );

  const seenItems = new Set();
  const matched = [];

  for (const p of readCollection("products")) {
    if (Number(p.price) <= 0) continue;
    const productOes = String(p.itemOe || "")
      .split(";")
      .map((oe) => oe.replace(/\s+/g, "").toLowerCase())
      .filter(Boolean);

    if (productOes.some((oe) => uniqueSet.has(oe)) && !seenItems.has(p.item)) {
      seenItems.add(p.item);
      matched.push(p);
    }
  }

  res.json(matched);
});

// GET /api/local/products/search?itemOe=12345&name=abc
router.get("/products/search", (req, res) => {
  const itemOe = String(req.query.itemOe || "").trim().toLowerCase();
  const name = String(req.query.name || "").trim().toLowerCase();

  const products = readCollection("products").filter((p) => {
    const matchOe = !itemOe || String(p.itemOe || "").toLowerCase().includes(itemOe);
    const matchName = !name || String(p.name || "").toLowerCase().includes(name);
    return matchOe && matchName;
  });

  res.json(products);
});

// GET /api/local/products/by-itemId?itemId=12345
router.get("/products/by-itemId", (req, res) => {
  const itemId = String(req.query.itemId || "").trim().toLowerCase();
  const limit = Math.min(parseInt(req.query.limit, 10) || 50, 800);

  if (!itemId) return res.json([]);

  const products = readCollection("products").filter((p) =>
    String(p.item || "").toLowerCase().includes(itemId)
  );

  // Prioritize exact match first
  products.sort((a, b) => {
    const aExact = String(a.item || "").toLowerCase() === itemId ? 0 : 1;
    const bExact = String(b.item || "").toLowerCase() === itemId ? 0 : 1;
    return aExact - bExact;
  });

  res.json(products.slice(0, limit));
});

// GET /api/local/products/random?limit=10
router.get("/products/random", (req, res) => {
  const limit = Math.min(parseInt(req.query.limit, 10) || 10, 100);
  const available = readCollection("products").filter(
    (p) => Number(p.price) > 0 && Number(p.stock) > 0
  );

  // Fisher-Yates shuffle
  const shuffled = [...available];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  res.json(shuffled.slice(0, limit));
});

module.exports = router;
