import { celebrate, Joi } from "celebrate";

export const saveAwardCertification = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    heading_text_1: Joi.string().allow("", null).optional(),
    heading_text_2: Joi.string().allow("", null).optional(),
    certificate: Joi.string().allow("", null).optional(),
    awards: Joi.array().items(Joi.number().required()).optional(),
  }),
});
