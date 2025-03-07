import { celebrate, Joi } from "celebrate";

export const credentialDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
