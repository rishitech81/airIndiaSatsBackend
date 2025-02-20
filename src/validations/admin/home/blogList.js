import { celebrate, Joi } from "celebrate";

export const blogList = celebrate({
  query: Joi.object({
    search_name: Joi.string().optional().allow("", null),
  }),
});
