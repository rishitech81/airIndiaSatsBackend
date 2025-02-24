import { celebrate, Joi } from "celebrate";

export const cmsList = celebrate({
  query: Joi.object({
    page: Joi.number().optional(),
    limit: Joi.number().optional(),
    sort_by: Joi.string().optional().allow("", null).valid("created_at"),
    sort_order: Joi.string().optional().allow("", null).valid("asc", "desc"),
  }),
});
