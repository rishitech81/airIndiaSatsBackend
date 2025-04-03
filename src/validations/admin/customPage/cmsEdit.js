import { celebrate, Joi } from "celebrate";

export const cmsEdit = celebrate({
  body: Joi.object({
    page_id: Joi.number().required(),
    title: Joi.string().required(),
    content: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
    banner_text: Joi.string().allow("", null),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
