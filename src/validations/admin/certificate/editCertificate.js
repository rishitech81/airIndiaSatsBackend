import { celebrate, Joi } from "celebrate";

export const editCertificate = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    certificate_name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
