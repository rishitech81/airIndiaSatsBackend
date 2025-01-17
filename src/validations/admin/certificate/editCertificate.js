import { celebrate, Joi } from "celebrate";

export const editCertificate = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    name: Joi.string().required(),
    description: Joi.string().required(),
    issue_date: Joi.date().allow(null).optional(),
    order_no: Joi.number().optional(),
    icon: Joi.object().allow(null).optional(),
  }),
});
