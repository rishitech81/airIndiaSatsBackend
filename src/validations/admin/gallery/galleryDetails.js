import { celebrate, Joi } from "celebrate";

export const galleryDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
