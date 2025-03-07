import { celebrate, Joi } from "celebrate";

export const addCredentialCategory = celebrate({
  body: Joi.object({
    category_name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
