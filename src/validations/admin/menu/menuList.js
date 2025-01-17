import { celebrate, Joi } from "celebrate";

export const menuList = celebrate({
  query: Joi.object({
    page: Joi.number().optional(),
    limit: Joi.number().optional(),
    type: Joi.number().optional().allow("", null),
    name: Joi.string().optional().allow("", null),
    sort_by: Joi.string().optional().allow("", null).valid("type", "name", "created_at"),
    sort_order: Joi.string().optional().allow("", null).valid("asc", "desc"),
  }),
});
