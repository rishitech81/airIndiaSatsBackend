import { celebrate, Joi } from "celebrate";

export const saveAboutAnctpl = celebrate({
  body: Joi.object({
    id: Joi.number().optional(),
    homeSec2_main_heading: Joi.string().optional(),
    homeSec2_sub_heading: Joi.string().optional(),
    homeSec2_description: Joi.string().optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
