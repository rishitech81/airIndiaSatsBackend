import { celebrate, Joi } from "celebrate";

export const editCredentialCategory = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    category_name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
