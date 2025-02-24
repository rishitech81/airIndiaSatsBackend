import { celebrate, Joi } from "celebrate";

export const teamDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
