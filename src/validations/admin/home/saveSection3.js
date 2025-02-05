import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const saveSection3 = celebrate({
  body: Joi.object({
    id: Joi.number().optional(),
    sec3_main_heading: Joi.string().optional(),
    sec3_sub_heading: Joi.string().optional(),
    sec3_title1: Joi.string().optional(),
    sec3_des1: Joi.string().optional(),
    sec3_link1: Joi.string().optional(),
    sec3_title2: Joi.string().optional(),
    sec3_des2: Joi.string().optional(),
    sec3_link2: Joi.string().optional(),
    sec3_title3: Joi.string().optional(),
    sec3_des3: Joi.string().optional(),
    sec3_link3: Joi.string().optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
