import { celebrate, Joi } from "celebrate";

export const partnerList = celebrate({
  query: Joi.object({
    search_name: Joi.string().optional().allow("", null),
  }),
});
