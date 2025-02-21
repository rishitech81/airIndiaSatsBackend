import { celebrate, Joi } from "celebrate";

export const addGallery = celebrate({
  body: Joi.object({
    title: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
