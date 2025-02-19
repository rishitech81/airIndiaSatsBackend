import { celebrate, Joi } from "celebrate";

export const customPage = celebrate({
  params: Joi.object({
    page: Joi.string().required(),
  }),
});
