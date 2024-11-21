import { celebrate, Joi } from "celebrate";

export const deleteMenu = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
