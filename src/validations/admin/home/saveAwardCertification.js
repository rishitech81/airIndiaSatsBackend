import { celebrate, Joi } from "celebrate";

export const saveAwardCertification = celebrate({
  body: Joi.object({
    id: Joi.number().optional(),
    heading_text_1: Joi.string().optional(),
    heading_text_2: Joi.string().optional(),
    certificate: Joi.string().optional(),
    awards: Joi.array().items(Joi.number().required()).optional(),
  }),
});
