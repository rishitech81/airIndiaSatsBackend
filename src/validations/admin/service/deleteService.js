import { celebrate, Joi } from "celebrate";

export const deleteService = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
