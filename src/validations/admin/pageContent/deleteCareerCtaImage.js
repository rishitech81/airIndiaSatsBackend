import { celebrate, Joi } from "celebrate";

export const deleteCareerCtaImage = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    setting_id: Joi.number().required(),
  }),
});
