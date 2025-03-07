import { celebrate, Joi } from "celebrate";

export const deleteCredential = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
