import { celebrate, Joi } from "celebrate";

export const addClient = celebrate({
  body: Joi.object({
    client_name: Joi.string().required(),
    company_name: Joi.string().required(),
    designation: Joi.string().allow(null).allow("").required(),
    description: Joi.string().allow(null).allow("").required(),
    client_feedback: Joi.string().allow(null).allow("").optional(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
