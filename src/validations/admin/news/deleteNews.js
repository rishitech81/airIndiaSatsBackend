import { celebrate, Joi } from "celebrate";

export const deleteNews = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
