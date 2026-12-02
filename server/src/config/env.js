const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

module.exports = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  isProd: process.env.NODE_ENV === "production",
  jwtSecret: process.env.JWT_SECRET || "attruck-demo-jwt-secret-change-in-prod",
  jwtRefreshSecret:
    process.env.JWT_REFRESH_SECRET || "attruck-demo-refresh-secret-change-in-prod",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  serverUri: process.env.SERVER_URI || "http://localhost:5000",
  demoAutoConfirmEmail: process.env.DEMO_AUTO_CONFIRM_EMAIL !== "false",
};
