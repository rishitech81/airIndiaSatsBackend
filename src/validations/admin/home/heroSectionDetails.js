import { celebrate, Joi } from "celebrate";

export const heroSectionDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
