import { celebrate, Joi } from "celebrate";

export const addTender = celebrate({
  body: Joi.object({
    client_name: Joi.string().required(),
    company_name: Joi.string().required(),
    designation: Joi.string().required(),
    description: Joi.string().required(),
    client_feedback: Joi.string().allow(null).allow("").optional(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
