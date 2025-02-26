import { celebrate, Joi } from "celebrate";

export const saveCareerCta = celebrate({
  body: Joi.object({
    id: Joi.number().allow(null).allow("").optional(),
    heading: Joi.string().allow(null).allow("").optional(),
    content: Joi.string().allow(null).allow("").optional(),
    botton_txt: Joi.string().allow(null).allow("").optional(),
    detail_link: Joi.string().allow(null).allow("").optional(),
    files: Joi.array().allow(null).allow("").optional(),
  }),
});
