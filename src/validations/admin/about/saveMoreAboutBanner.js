import { celebrate, Joi } from "celebrate";

export const saveMoreAboutBanner = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    display_text: Joi.string().allow("", null).optional(),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
