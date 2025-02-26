import { celebrate, Joi } from "celebrate";

export const saveNewsEvent = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    news_event: Joi.array().items(Joi.number().optional()).optional(),
  }),
});
