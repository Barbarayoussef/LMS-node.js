import joi from "joi";

export const courseSchema = joi.object({
  title: joi.string().required().min(3).max(100),
  description: joi.string().required().min(15).max(200),
  price: joi.number().required().min(0),
  category: joi.string().required().min(2).max(50),
});
