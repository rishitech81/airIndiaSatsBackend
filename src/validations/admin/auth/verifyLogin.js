import { celebrate, Joi } from "celebrate";

export const verifyLogin = celebrate({
  body: Joi.object({
    email: Joi.string().email().required(),
    verification_code: Joi.string().required(),
  }),
});
