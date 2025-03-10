import { celebrate, Joi } from "celebrate";

export const certificateDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
