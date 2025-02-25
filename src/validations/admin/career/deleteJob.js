import { celebrate, Joi } from "celebrate";

export const deleteJob = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
