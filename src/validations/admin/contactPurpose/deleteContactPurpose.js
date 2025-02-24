import { celebrate, Joi } from "celebrate";

export const deleteContactPurpose = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
