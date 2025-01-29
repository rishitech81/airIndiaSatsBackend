import { celebrate, Joi } from "celebrate";

export const deleteFaq = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
