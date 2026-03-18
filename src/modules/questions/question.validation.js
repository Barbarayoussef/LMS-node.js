import joi from "joi";

export const questionSchema = joi
  .object({
    text: joi.string().required(),
    options: joi.array().required().min(2).max(5),
    correctAnswerIndex: joi.number().required(),
  })
  .custom((value, helpers) => {
    console.log(value);

    if (value.correctAnswerIndex >= value.options.length) {
      return helpers.error();
    }
    return value;
  });
