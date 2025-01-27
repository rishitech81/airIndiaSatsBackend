import { celebrate, Joi } from "celebrate";

export const cmsList = celebrate({
  body: Joi.object({
    page_type: Joi.string().required().valid("terms-conditions", "privacy-policies"),
    page: Joi.number().optional(),
    limit: Joi.number().optional(),
  }),
});
