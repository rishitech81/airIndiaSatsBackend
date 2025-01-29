import { celebrate, Joi } from "celebrate";

export const addFaqCategory = celebrate({
  body: Joi.object({
    category_name: Joi.string().required(),
    status: Joi.string().required().allow("active","inactive")
  }),
});
