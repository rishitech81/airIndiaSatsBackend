import { celebrate, Joi } from "celebrate";

export const addContactPurpose = celebrate({
  body: Joi.object({
    name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
