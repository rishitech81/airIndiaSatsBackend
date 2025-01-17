import { celebrate, Joi } from "celebrate";

export const deleteCertificate = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
