import { celebrate, Joi } from "celebrate";

export const saveBlog = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    blogs: Joi.array().items(Joi.number().optional()).optional(),
  }),
});
