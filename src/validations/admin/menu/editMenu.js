import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const editMenu = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    name: Joi.string().required(),
    slug: Joi.string().required(),
    type: Joi.string().valid("header", "footer").default("header"),
    parent_id: Joi.number().allow(null).optional(),
  }),
});
