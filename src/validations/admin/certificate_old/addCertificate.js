import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const addCertificate = celebrate({
  body: Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
    issue_date: Joi.date().allow(null).optional(),
    order_no: Joi.number().optional(),
    icon: Joi.string().allow(null).allow("").optional(),
  }),
});
