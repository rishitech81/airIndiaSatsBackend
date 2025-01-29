import { celebrate, Joi } from "celebrate";

export const editFaq = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    category_id: Joi.number().required(),
    question: Joi.string().required(),
    answer: Joi.string().required(),
    status: Joi.string().required().allow("active","inactive")
  }),
});
