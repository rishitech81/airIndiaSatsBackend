import { celebrate, Joi } from "celebrate";

export const editService = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    name: Joi.string().required(),
    caption: Joi.string().required(),
    description: Joi.string().required(),
    cta_button_text: Joi.string().allow(null).allow("").optional(),
    cta_button_url: Joi.string().allow(null).allow("").optional(),
    order_no: Joi.number().optional(),
    icon: Joi.string().allow(null).allow("").optional(),
  }),
});
