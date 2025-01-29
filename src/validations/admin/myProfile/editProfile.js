import { celebrate, Joi } from "celebrate";

export const editProfile = celebrate({
  body: Joi.object({
    name: Joi.string().required(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
