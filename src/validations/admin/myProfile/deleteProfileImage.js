import { celebrate, Joi } from "celebrate";

export const deleteProfileImage = celebrate({
  body: Joi.object({
    user_id: Joi.number().optional().allow("",null),
  }),
});
