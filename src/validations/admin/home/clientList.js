import { celebrate, Joi } from "celebrate";

export const clientList = celebrate({
  params: Joi.object({
    search_name: Joi.string().optional().allow("", null),
  }),
});
