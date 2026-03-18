import joi from "joi";

export const sessionSchema = joi.object({
  title: joi.string().required().min(3).max(100),
  order: joi.number().integer().required(1),
  contentType: joi.string().required().valid("video", "pdf"),
  filePath: joi.string().required(),
  duration: joi.number().required(),
});
