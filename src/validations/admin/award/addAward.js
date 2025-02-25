import { celebrate, Joi } from "celebrate";

export const addAward = celebrate({
  body: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    website_link: Joi.string().allow(null).allow("").optional(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
