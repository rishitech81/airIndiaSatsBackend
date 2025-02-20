import { celebrate, Joi } from "celebrate";

export const editClient = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    client_name: Joi.string().required(),
    company_name: Joi.string().required(),
    designation: Joi.string().required(),
    description: Joi.string().required(),
    client_feedback: Joi.string().allow(null).allow("").optional(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
