import { celebrate, Joi } from "celebrate";

export const serviceDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
