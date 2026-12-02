const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const compression = require("compression");
const path = require("path");

const { corsOrigin } = require("./config/env");
const { logger } = require("./utils/logger");
const { readCollection } = require("./utils/jsonDb");

const martexRoutes = require("./routes/martex.routes");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const cartRoutes = require("./routes/cart.routes");
const localRoutes = require("./routes/local.routes");
const orderRoutes = require("./routes/order.routes");
const paymentRoutes = require("./routes/payment.routes");

const app = express();

app.set("trust proxy", 1);

app.use(
  compression({
    level: 6,
    threshold: 0,
  })
);

const allowedOrigins = String(corsOrigin || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.includes(origin)) return true;
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "blob:"],
        connectSrc: ["'self'", "http://localhost:*", "http://127.0.0.1:*", ...allowedOrigins],
      },
    },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  message: "Too many requests from this IP, please try again later.",
});
app.use(globalLimiter);

app.get("/api/health", (_req, res) => {
  const products = readCollection("products");
  const groups = readCollection("groups");
  res.json({
    status: "ok",
    mode: "offline-json",
    productsCount: products.length,
    groupsCount: groups.length,
  });
});

app.use("/api/martex", martexRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/local", localRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);

app.use(express.static(path.join(__dirname, "public")));

app.use((error, _req, res, _next) => {
  logger.error("Server error:", error);
  res.status(error.status || 400).json({
    error: error.message || "Internal Server Error",
  });
});

module.exports = app;
