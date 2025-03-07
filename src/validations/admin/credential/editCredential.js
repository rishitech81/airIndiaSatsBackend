import { celebrate, Joi } from "celebrate";

export const editCredential = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    category_id: Joi.number().required(),
    title: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
