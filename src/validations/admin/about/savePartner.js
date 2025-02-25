import { celebrate, Joi } from "celebrate";

export const savePartner = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    display_text: Joi.string().allow("", null).optional(),
    parters: Joi.array().items(Joi.number().optional()).optional(),
  }),
});
