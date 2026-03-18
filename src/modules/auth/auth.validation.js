import joi from "joi";

export const signupSchema = joi.object({
  email: joi.string().required().email(),
  password: joi
    .string()
    .required()
    .pattern(
      new RegExp(
        "^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$",
      ),
    ),
  name: joi.string().required().min(2).max(50),
  role: joi
    .string()
    .optional()
    .valid("teacher", "student", "admin")
    .default("student"),
  cardNumber: joi.string().optional().min(16).max(16),
});

export const loginSchema = joi.object({
  email: joi.string().required().email(),
  password: joi.string().required(),
});
