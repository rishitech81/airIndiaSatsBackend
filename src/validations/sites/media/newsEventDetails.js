import { celebrate, Joi } from "celebrate";

export const newsEventDetails = celebrate({
  params: Joi.object({
    id: Joi.string().required(),
  }),
});
