import { celebrate, Joi } from "celebrate";

export const saveBusinessExcellence = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    heading: Joi.string().allow("", null).optional(),
    content: Joi.string().allow("", null).optional(),
    list_title: Joi.string().allow("", null).optional(),
    list_description: Joi.string().allow("", null).optional(),
    list_title_1: Joi.string().allow("", null).optional(),
    list_description_1: Joi.string().allow("", null).optional(),
    list_title_2: Joi.string().allow("", null).optional(),
    list_description_2: Joi.string().allow("", null).optional(),
    subject: Joi.string().allow("", null).optional(),
    description: Joi.string().allow("", null).optional(),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    is_fdel_1: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().allow(null).allow("").optional(),
    file_1: Joi.string().allow(null).allow("").optional(),
  }),
});
