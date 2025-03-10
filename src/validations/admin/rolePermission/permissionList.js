import { celebrate, Joi } from "celebrate";

export const permissionList = celebrate({
  query: Joi.object({
    role: Joi.number().required(),
    user_id: Joi.number().required(),
  }),
});
