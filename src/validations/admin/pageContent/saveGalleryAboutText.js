import { celebrate, Joi } from "celebrate";

export const saveGalleryAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    heading_txt: Joi.string().optional().allow("", null),
  }),
});
