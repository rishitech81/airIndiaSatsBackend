import { celebrate, Joi } from "celebrate";

export const saveMoreAboutAnctpl = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    sec3_main_heading: Joi.string().allow(null).allow("").optional(),
    sec3_sub_heading: Joi.string().allow(null).allow("").optional(),
    sec3_title1: Joi.string().allow(null).allow("").optional(),
    sec3_des1: Joi.string().allow(null).allow("").optional(),
    sec3_link1: Joi.string().allow(null).allow("").optional(),
    sec3_title2: Joi.string().allow(null).allow("").optional(),
    sec3_des2: Joi.string().allow(null).allow("").optional(),
    sec3_link2: Joi.string().allow(null).allow("").optional(),
    sec3_title3: Joi.string().allow(null).allow("").optional(),
    sec3_des3: Joi.string().allow(null).allow("").optional(),
    sec3_link3: Joi.string().allow(null).allow("").optional(),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
