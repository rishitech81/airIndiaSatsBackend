import { celebrate, Joi } from "celebrate";

export const saveMoreAboutAirIndiaSats = celebrate({
  body: Joi.object({
    id: Joi.number().allow(null).allow("").optional(),
    title: Joi.string().allow(null).allow("").optional(),
    description: Joi.string().allow(null).allow("").optional(),
    detail_link: Joi.string().allow(null).allow("").optional(),
    files: Joi.array().allow(null).allow("").optional(),
  }),
});
