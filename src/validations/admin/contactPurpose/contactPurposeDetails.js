import { celebrate, Joi } from "celebrate";

export const contactPurposeDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
