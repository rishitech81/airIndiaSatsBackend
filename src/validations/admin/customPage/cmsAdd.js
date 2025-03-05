import { celebrate, Joi } from "celebrate";

export const cmsAdd = celebrate({
  body: Joi.object({
    title: Joi.string().required(),
    content: Joi.string().required(),
  }),
});
