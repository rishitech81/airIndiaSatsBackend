import { celebrate, Joi } from "celebrate";

export const tenderList = celebrate({
  query: Joi.object({
    page: Joi.number().optional(),
    limit: Joi.number().optional(),
    search_text: Joi.string().optional().allow("", null),
    search_category: Joi.string().optional().allow("", null),
  }),
});
