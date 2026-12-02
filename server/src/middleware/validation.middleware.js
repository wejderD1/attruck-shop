const Joi = require("joi");

const registerSchema = Joi.object({
  imieNazwisko: Joi.string().min(2).required().messages({
    "string.min": "Imię i nazwisko musi mieć co najmniej 2 znaki",
    "any.required": "Imię i nazwisko jest wymagane",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Nieprawidłowy format email",
    "any.required": "Email jest wymagany",
  }),
  haslo: Joi.string()
    .min(8)
    .pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/)
    .required()
    .messages({
      "string.min": "Hasło musi mieć co najmniej 8 znaków",
      "string.pattern.base":
        "Hasło musi zawierać wielką literę, małą literę, cyfrę i znak specjalny",
      "any.required": "Hasło jest wymagane",
    }),
  phone: Joi.string().allow("").optional(),
  adress: Joi.object({
    street: Joi.string().allow(""),
    apt: Joi.string().allow(""),
    city: Joi.string().allow(""),
    voivodeship: Joi.string().allow(""),
    postalCode: Joi.string().allow(""),
  }).optional(),
});

const registerValidation = (req, res, next) => {
  const { error } = registerSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  next();
};

module.exports = { registerValidation };
