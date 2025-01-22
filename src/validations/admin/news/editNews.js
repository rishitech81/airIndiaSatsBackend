import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const editNews = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    title: Joi.string().required(),
    type: Joi.string().required().allow("announcement","news","notice","event"),
    short_description: Joi.string().optional(),
    description: Joi.string().optional(),
    website_link: Joi.string().optional(),
    published_at: Joi.string().isoDate('Y-m-d').required(),
    status: Joi.string().required().allow("active","inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
