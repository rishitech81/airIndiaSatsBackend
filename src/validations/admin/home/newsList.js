import { celebrate, Joi } from "celebrate";

export const newsList = celebrate({
  params: Joi.object({
    search_name: Joi.string().optional().allow("", null),
  }),
});
