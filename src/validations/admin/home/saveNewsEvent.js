import { celebrate, Joi } from "celebrate";

export const saveNewsEvent = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    title: Joi.string().allow("", null).optional(),
    description: Joi.string().allow("", null).optional(),
    news: Joi.array().items(Joi.number().required()).optional(),
    client_tele: Joi.array().items(Joi.number().required()).optional(),
  }),
});
