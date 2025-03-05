import { celebrate, Joi } from "celebrate";

export const cmsList = celebrate({
  body: Joi.object({
    page: Joi.number().optional().allow("", "null"),
    limit: Joi.number().optional().allow("", "null"),
  }),
});
