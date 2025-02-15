import { celebrate, Joi } from "celebrate";

export const saveHeroSection = celebrate({
  body: Joi.object({
    id: Joi.number().allow(null).allow("").optional(),
    setting_id: Joi.number().allow(null).allow("").optional(),
    hero_sec_main_heading: Joi.string().allow(null).allow("").optional(),
    hero_sec_sub_heading: Joi.string().allow(null).allow("").optional(),
    duration: Joi.number().allow(null).allow("").optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
