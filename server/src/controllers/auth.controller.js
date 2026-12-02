const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { readCollection, writeCollection, generateId } = require("../utils/jsonDb");
const { logger } = require("../utils/logger");
const {
  jwtSecret,
  jwtRefreshSecret,
  jwtExpiresIn,
  frontendUrl,
  isProd,
  demoAutoConfirmEmail,
} = require("../config/env");

function getCookieOptions(maxAgeMs) {
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "None" : "Lax",
    maxAge: maxAgeMs,
  };
}

function issueTokens(userId) {
  const accessToken = jwt.sign({ id: userId }, jwtSecret, {
    expiresIn: jwtExpiresIn,
  });
  const refreshToken = jwt.sign({ id: userId }, jwtRefreshSecret, {
    expiresIn: "7d",
  });
  return { accessToken, refreshToken };
}

function sanitizeUserResponse(user) {
  return {
    id: user._id,
    _id: user._id,
    imieNazwisko: user.imieNazwisko,
    email: user.email,
    phone: user.phone || "",
    adress: user.adress || {},
    rola: user.rola || "user",
  };
}

const registerUser = async (req, res, next) => {
  try {
    const { imieNazwisko, email, haslo, phone, adress } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const users = readCollection("users");
    const existing = users.find((u) => u.email === normalizedEmail);
    if (existing) {
      logger.warn(`Attempt to register with existing email: ${normalizedEmail}`);
      return res
        .status(400)
        .json({ message: `Email już istnieje: ${existing.email}` });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(haslo, salt);
    const emailConfirmationToken = crypto.randomBytes(20).toString("hex");
    const userId = generateId();
    const { accessToken, refreshToken } = issueTokens(userId);
    const now = new Date().toISOString();

    const newUser = {
      _id: userId,
      imieNazwisko: imieNazwisko.trim(),
      email: normalizedEmail,
      phone: phone || "",
      haslo: hashedPassword,
      adress: adress || {},
      rola: "user",
      isEmailConfirmed: demoAutoConfirmEmail,
      emailConfirmationToken: demoAutoConfirmEmail ? null : emailConfirmationToken,
      refreshToken,
      createdAt: now,
      updatedAt: now,
    };

    users.push(newUser);
    writeCollection("users", users);

    const confirmUrl = `${frontendUrl}/confirm-email?token=${emailConfirmationToken}&email=${encodeURIComponent(
      normalizedEmail
    )}`;
    logger.info(`[DEMO] Registered user ${normalizedEmail}. Confirm URL: ${confirmUrl}`);

    res.cookie("accessToken", accessToken, getCookieOptions(15 * 60 * 1000));
    res.cookie(
      "refreshToken",
      refreshToken,
      getCookieOptions(7 * 24 * 60 * 60 * 1000)
    );

    res.status(201).json({
      message: demoAutoConfirmEmail
        ? "Konto zostało utworzone (tryb demo: email potwierdzony automatycznie)."
        : "Użytkownik zarejestrowany pomyślnie. Sprawdź email aby potwierdzić adres.",
      user: sanitizeUserResponse(newUser),
    });
  } catch (err) {
    logger.error(`Error in registerUser: ${err.message}`);
    next(err);
  }
};

const confirmEmail = async (req, res, next) => {
  try {
    const { token, email } = req.params;
    const normalizedEmail = decodeURIComponent(email).toLowerCase();
    const users = readCollection("users");
    const user = users.find(
      (u) =>
        u.email === normalizedEmail &&
        (u.emailConfirmationToken === token || u.isEmailConfirmed)
    );

    if (!user) {
      return res
        .status(400)
        .json({ message: "Nieprawidłowy token potwierdzenia lub email" });
    }

    user.isEmailConfirmed = true;
    user.emailConfirmationToken = null;
    user.updatedAt = new Date().toISOString();
    writeCollection("users", users);

    res.json({ message: "Adres email został potwierdzony", status: 200 });
  } catch (err) {
    logger.error(`Error in confirmEmail: ${err.message}`);
    next(err);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, haslo } = req.body;
    if (!email || !haslo) {
      return res.status(400).json({ message: "Nieprawidłowe dane logowania" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const users = readCollection("users");
    const user = users.find((u) => u.email === normalizedEmail);

    if (!user || !(await bcrypt.compare(haslo, user.haslo))) {
      return res.status(401).json({ message: "Nieprawidłowy email lub hasło" });
    }

    if (!user.isEmailConfirmed) {
      return res.status(403).json({ message: "Email nie został potwierdzony" });
    }

    const { accessToken, refreshToken } = issueTokens(user._id);
    user.refreshToken = refreshToken;
    user.updatedAt = new Date().toISOString();
    writeCollection("users", users);

    res.cookie("accessToken", accessToken, getCookieOptions(15 * 60 * 1000));
    res.cookie(
      "refreshToken",
      refreshToken,
      getCookieOptions(7 * 24 * 60 * 60 * 1000)
    );

    res.json({
      message: "Zalogowano pomyślnie",
      user: sanitizeUserResponse(user),
    });
  } catch (err) {
    logger.error(`Error in loginUser: ${err.message}`);
    next(err);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const users = readCollection("users");
    const user = users.find((u) => u.email === email?.trim().toLowerCase());
    if (!user) {
      return res.status(400).json({ message: "Nie ma takiego użytkownika" });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 3600000;
    writeCollection("users", users);

    logger.info(`[DEMO] Password reset token for ${user.email}: ${resetToken}`);
    res.json({ message: "Email do resetu hasła wysłany (tryb demo)" });
  } catch (err) {
    next(err);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    const users = readCollection("users");
    const user = users.find(
      (u) =>
        u.resetPasswordToken === token &&
        Number(u.resetPasswordExpires || 0) > Date.now()
    );
    if (!user) {
      return res
        .status(400)
        .json({ message: "Token jest nieprawidłowy lub wygasł" });
    }

    const salt = await bcrypt.genSalt(10);
    user.haslo = await bcrypt.hash(newPassword, salt);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    user.updatedAt = new Date().toISOString();
    writeCollection("users", users);

    res.json({ message: "Hasło zostało zresetowane" });
  } catch (err) {
    next(err);
  }
};

const refreshTokenHandler = async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) return res.status(401).json({ message: "Brak refresh tokena" });

    const decoded = jwt.verify(token, jwtRefreshSecret);
    const users = readCollection("users");
    const user = users.find((u) => u._id === decoded.id);
    if (!user || user.refreshToken !== token) {
      return res.status(401).json({ message: "Refresh token nieprawidłowy" });
    }

    const { accessToken: newAccess, refreshToken: newRefresh } = issueTokens(
      user._id
    );
    user.refreshToken = newRefresh;
    user.updatedAt = new Date().toISOString();
    writeCollection("users", users);

    res.cookie("accessToken", newAccess, getCookieOptions(15 * 60 * 1000));
    res.cookie(
      "refreshToken",
      newRefresh,
      getCookieOptions(7 * 24 * 60 * 60 * 1000)
    );

    res.json({ message: "Tokens refreshed" });
  } catch (err) {
    res.status(401).json({ message: "Nieprawidłowy lub wygasły refresh token" });
  }
};

const logoutUser = async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (token) {
    const decoded = jwt.decode(token);
    if (decoded?.id) {
      const users = readCollection("users");
      const user = users.find((u) => u._id === decoded.id);
      if (user) {
        user.refreshToken = null;
        writeCollection("users", users);
      }
    }
  }
  res.clearCookie("accessToken", getCookieOptions(0));
  res.clearCookie("refreshToken", getCookieOptions(0));
  res.json({ message: "Wylogowano" });
};

module.exports = {
  registerUser,
  confirmEmail,
  loginUser,
  forgotPassword,
  resetPassword,
  refreshTokenHandler,
  logoutUser,
};
