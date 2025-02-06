import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";
import award from "../../../models/award.js";

export const saveAwardCertification = celebrate({
  body: Joi.object({
    id: Joi.number().optional(),
    heading_text_1: Joi.string().optional(),
    heading_text_2: Joi.string().optional(),
    certificate: Joi.string().optional(),
    awards: Joi.array().items(Joi.number().required()).optional(),
  }),
});
