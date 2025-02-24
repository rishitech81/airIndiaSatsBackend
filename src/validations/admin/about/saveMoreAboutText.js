import { celebrate, Joi } from "celebrate";

export const saveMoreAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    title: Joi.string().allow("", null).optional(),
    heading_txt: Joi.string().allow("", null).optional(),
    content: Joi.string().allow("", null).optional(),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    is_fdel_1: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().allow(null).allow("").optional(),
    file_1: Joi.string().allow(null).allow("").optional(),
  }),
});
