import { celebrate, Joi } from "celebrate";

export const jobDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
