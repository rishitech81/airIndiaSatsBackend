import { celebrate, Joi } from "celebrate";

export const blogList = celebrate({
  query: Joi.object({
    page: Joi.number().optional(),
    limit: Joi.number().optional(),
    name: Joi.string().optional().allow("", null),
    search_date_type: Joi.string().optional().allow("", null, "created_date", "published_date"),
    start_date: Joi.date().iso().optional().allow("", null),
    end_date: Joi.date().iso().optional().allow("", null),
    sort_by: Joi.string().optional().allow("", null).valid("name", "created_at", "published_date"),
    sort_order: Joi.string().optional().allow("", null).valid("asc", "desc"),
  }),
});
