import { celebrate, Joi } from "celebrate";

export const deleteBlog = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
