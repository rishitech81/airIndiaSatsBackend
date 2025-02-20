import { celebrate, Joi } from "celebrate";

export const inquiryDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
