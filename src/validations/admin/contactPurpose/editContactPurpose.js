import { celebrate, Joi } from "celebrate";

export const editContactPurpose = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
