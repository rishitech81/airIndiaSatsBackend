import { celebrate, Joi } from "celebrate";

export const addCredential = celebrate({
  body: Joi.object({
    category_id: Joi.number().required(),
    title: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
