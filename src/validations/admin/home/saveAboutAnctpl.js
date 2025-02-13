import { celebrate, Joi } from "celebrate";

export const saveAboutAnctpl = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    homeSec2_main_heading: Joi.string().allow("", null).optional(),
    homeSec2_sub_heading: Joi.string().allow("", null).optional(),
    homeSec2_description: Joi.string().allow("", null).optional(),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
