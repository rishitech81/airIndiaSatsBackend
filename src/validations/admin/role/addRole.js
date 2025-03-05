import { celebrate, Joi } from "celebrate";

export const addRole = celebrate({
  body: Joi.object({
    role_name: Joi.string().required(),
    role_display_name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
