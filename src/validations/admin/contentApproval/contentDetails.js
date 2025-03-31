import { celebrate, Joi } from "celebrate";

export const contentDetails = celebrate({
  params: Joi.object({
    id: Joi.string().required(),
  }),
});
