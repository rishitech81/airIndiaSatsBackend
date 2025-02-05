import { celebrate, Joi } from "celebrate";

export const sectionDetails1 = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
