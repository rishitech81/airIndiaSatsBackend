import { celebrate, Joi } from "celebrate";

export const addBlog = celebrate({
  body: Joi.object({
    title: Joi.string().required(),
    short_description: Joi.string().optional(),
    description: Joi.string().optional(),
    website_link: Joi.string().optional(),
    published_at: Joi.string().isoDate('Y-m-d').required(),
    status: Joi.string().required().allow("active","inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
