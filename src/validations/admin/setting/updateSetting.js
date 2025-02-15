import { celebrate, Joi } from "celebrate";

export const updateSetting = celebrate({
  body: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    mobile: Joi.string().allow(null).allow("").optional(),
    address: Joi.string().allow(null).allow("").optional(),
    latitude: Joi.string().allow(null).allow("").optional(),
    longitude: Joi.string().allow(null).allow("").optional(),
    embed_link: Joi.string().allow(null).allow("").optional(),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    logo: Joi.string().allow(null).allow("").optional(),
  }),
});
