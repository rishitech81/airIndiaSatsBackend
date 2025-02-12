import { celebrate, Joi } from "celebrate";

export const saveGallery = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    title: Joi.string().allow("", null).optional(),
    description: Joi.string().allow("", null).optional(),
    gallery: Joi.array().items(Joi.number().required()).optional(),
  }),
});
