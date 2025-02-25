import { celebrate, Joi } from "celebrate";

export const saveMoreAboutClient = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    cleints: Joi.array().items(Joi.number().optional()).optional(),
  }),
});
