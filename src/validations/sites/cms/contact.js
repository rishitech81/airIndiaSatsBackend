import { celebrate, Joi } from "celebrate";
export const contact = celebrate({
  body: Joi.object({
    email: Joi.string().required().email(),
    name: Joi.string().required(),
    message: Joi.string().required(),
  }),
});
