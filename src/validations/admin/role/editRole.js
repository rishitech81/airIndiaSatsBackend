import { celebrate, Joi } from "celebrate";

export const editRole = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    role_name: Joi.string().required(),
    role_display_name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
