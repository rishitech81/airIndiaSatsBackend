import { celebrate, Joi } from "celebrate";

export const deleteClient = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
