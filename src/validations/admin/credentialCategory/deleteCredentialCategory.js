import { celebrate, Joi } from "celebrate";

export const deleteCredentialCategory = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
