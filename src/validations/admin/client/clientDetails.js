import { celebrate, Joi } from "celebrate";

export const clientDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
