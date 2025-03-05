import { celebrate, Joi } from "celebrate";

export const cmsDelete = celebrate({
  body: Joi.object({
    page_id: Joi.number().required(),
  }),
});
