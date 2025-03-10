import { celebrate, Joi } from "celebrate";

export const addCertificate = celebrate({
  body: Joi.object({
    certificate_name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
