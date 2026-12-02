const jwt = require("jsonwebtoken");
const { readCollection } = require("../utils/jsonDb");
const { jwtSecret } = require("../config/env");

const protect = async (req, res, next) => {
  let token = req.cookies?.accessToken || null;

  if (
    !token &&
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Brak autoryzacji" });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    const users = readCollection("users");
    const user = users.find((u) => u._id === decoded.id);
    if (!user) {
      return res.status(401).json({ message: "Użytkownik nie istnieje" });
    }

    const { haslo, resetPasswordToken, resetPasswordExpires, ...safeUser } = user;
    req.user = safeUser;
    req.user.id = safeUser._id;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token wygasł", expired: true });
    }
    return res.status(401).json({ message: "Nieprawidłowy token" });
  }
};

module.exports = { protect };
