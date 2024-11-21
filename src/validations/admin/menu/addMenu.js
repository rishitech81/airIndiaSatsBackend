import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const addMenu = celebrate({
  body: Joi.object({
    name: Joi.string().required(),
    slug: Joi.string().required(),
    type: Joi.string().valid("header", "footer").default("header"),
    parent_id: Joi.number().allow(null).optional(),
  }),
});
