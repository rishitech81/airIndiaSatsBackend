import { celebrate, Joi } from "celebrate";

export const certificateList = celebrate({
  query: Joi.object({
    page: Joi.number().optional(),
    limit: Joi.number().optional(),
    name: Joi.string().optional().allow("", null),
    sort_by: Joi.string().optional().allow("", null).valid("order_no", "name", "created_at"),
    sort_order: Joi.string().optional().allow("", null).valid("asc", "desc"),
  }),
});
