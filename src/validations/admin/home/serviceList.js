import { celebrate, Joi } from "celebrate";

export const serviceList = celebrate({
  params: Joi.object({
    search_name: Joi.string().optional().allow("", null),
  }),
});
