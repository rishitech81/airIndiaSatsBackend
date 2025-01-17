import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const addService = celebrate({
  body: Joi.object({
    name: Joi.string().required(),
    caption: Joi.string().required(),
    description: Joi.string().required(),
    cta_button_text: Joi.string().allow(null).allow("").optional(),
    cta_button_url: Joi.string().allow(null).allow("").optional(),
    order_no: Joi.number().optional(),
    icon: Joi.string().allow(null).allow("").optional(),
  }),
});
