import { celebrate, Joi } from "celebrate";

export const saveCareer = celebrate({
  body: Joi.object({
    id: Joi.number().allow(null).allow("").optional(),
    title: Joi.string().optional(),
    description: Joi.string().optional(),
    file: Joi.string().allow(null).allow("").optional(),
    file_certificates: Joi.string().allow(null).allow("").optional(),
  }),
});
