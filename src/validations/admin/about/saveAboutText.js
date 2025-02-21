import { celebrate, Joi } from "celebrate";

export const saveAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    title: Joi.string().allow("", null).optional(),
    heading_txt: Joi.string().allow("", null).optional(),
    sub_heading_txt: Joi.string().allow("", null).optional(),
    content: Joi.string().allow("", null).optional(),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
