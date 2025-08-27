import { celebrate, Joi } from "celebrate";

export const saveContactUs = celebrate({
  body: Joi.object({
    id: Joi.number().allow(null).allow("").optional(),
    heading_text_1: Joi.string().allow(null).allow("").optional(),
    heading_text_2: Joi.string().allow(null).allow("").optional(),
  }),
});
