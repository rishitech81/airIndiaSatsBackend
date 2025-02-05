import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const saveSection1 = celebrate({
  body: Joi.object({
    id: Joi.number().optional(),
    hero_sec_main_heading: Joi.string().optional(),
    hero_sec_sub_heading: Joi.string().optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
