import { celebrate, Joi } from "celebrate";

export const deleteGallery = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
