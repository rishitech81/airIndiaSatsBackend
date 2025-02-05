import { celebrate, Joi } from "celebrate";

export const newsDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
