import { celebrate, Joi } from "celebrate";

export const saveMoreAboutClientReview = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    client_review: Joi.array().items(Joi.number().required()).optional(),
  }),
});
