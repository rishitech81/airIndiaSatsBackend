import { celebrate, Joi } from "celebrate";

export const cmsAdd = celebrate({
  body: Joi.object({
    title: Joi.string().required(),
    content: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
    banner_text: Joi.string().allow("", null),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
