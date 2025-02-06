import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const addService = celebrate({
  body: Joi.object({
    name: Joi.string().required(),
    caption_text: Joi.string().required(),
    description: Joi.string().required(),
    status: Joi.string().required().allow("active","inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
