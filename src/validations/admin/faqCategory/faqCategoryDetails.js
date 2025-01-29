import { celebrate, Joi } from "celebrate";

export const faqCategoryDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
