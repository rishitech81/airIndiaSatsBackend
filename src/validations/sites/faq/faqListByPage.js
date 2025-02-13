import { celebrate, Joi } from "celebrate";

export const faqListByPage = celebrate({
  params: Joi.object({
    page_name: Joi.string().optional().allow("", null),
  }),
});
