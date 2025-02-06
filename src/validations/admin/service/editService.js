import { celebrate, Joi } from "celebrate";

export const editService = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    name: Joi.string().required(),
    caption_text: Joi.string().required(),
    description: Joi.string().required(),
    status: Joi.string().required().allow("active","inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
