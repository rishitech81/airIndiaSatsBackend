import { celebrate, Joi } from "celebrate";

export const saveNewsEvent = celebrate({
  body: Joi.object({
    id: Joi.number().optional(),
    title: Joi.string().optional(),
    description: Joi.string().optional(),
    news: Joi.array().items(Joi.number().required()).optional(),
    client_tele: Joi.array().items(Joi.number().required()).optional(),
  }),
});
