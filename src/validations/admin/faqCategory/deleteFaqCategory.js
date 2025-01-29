import { celebrate, Joi } from "celebrate";

export const deleteFaqCategory = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
