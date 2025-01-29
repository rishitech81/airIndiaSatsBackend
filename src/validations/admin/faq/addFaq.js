import { celebrate, Joi } from "celebrate";

export const addFaq = celebrate({
  body: Joi.object({
    category_id: Joi.number().required(),
    question: Joi.string().required(),
    answer: Joi.string().required(),
    status: Joi.string().required().allow("active","inactive")
  }),
});
