import { celebrate, Joi } from "celebrate";

export const faqList = celebrate({
  params: Joi.object({
    category_name: Joi.string().optional().allow("", null),
  }),
});
