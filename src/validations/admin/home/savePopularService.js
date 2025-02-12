import { celebrate, Joi } from "celebrate";

export const savePopularService = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    services: Joi.array().items(Joi.number().required()).optional(),
  }),
});
