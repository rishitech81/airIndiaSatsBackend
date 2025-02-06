import { celebrate, Joi } from "celebrate";

export const awardList = celebrate({
  params: Joi.object({
    search_name: Joi.string().optional().allow("",null),
  }),
});
