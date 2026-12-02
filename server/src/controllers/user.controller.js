const { readCollection, writeCollection } = require("../utils/jsonDb");

const getProfile = async (req, res) => {
  try {
    const users = readCollection("users");
    const user = users.find((u) => u._id === req.user.id);
    if (!user) {
      return res.status(404).json({ message: "Użytkownik nie znaleziony" });
    }

    const {
      haslo,
      resetPasswordToken,
      resetPasswordExpires,
      emailConfirmationToken,
      refreshToken,
      ...safeUser
    } = user;

    res.status(200).json({ ...safeUser, id: safeUser._id });
  } catch (err) {
    res.status(500).json({ message: "Błąd serwera" });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const { imieNazwisko, email, adress, phone } = req.body;
    const users = readCollection("users");
    const user = users.find((u) => u._id === req.user.id);
    if (!user) {
      return res.status(404).json({ message: "Użytkownik nie znaleziony" });
    }

    if (imieNazwisko) user.imieNazwisko = imieNazwisko;
    if (phone !== undefined) user.phone = phone;
    if (adress) user.adress = { ...(user.adress || {}), ...adress };
    if (email && email.toLowerCase() !== user.email) {
      user.email = email.toLowerCase();
    }
    user.updatedAt = new Date().toISOString();
    writeCollection("users", users);

    const { haslo, refreshToken, ...safeUser } = user;
    res.json({ message: "Profil zaktualizowany", user: safeUser });
  } catch (err) {
    res.status(500).json({ message: "Błąd serwera" });
  }
};

module.exports = { updateUserProfile, getProfile };
