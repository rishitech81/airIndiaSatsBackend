import { celebrate, Joi } from "celebrate";

export const deleteTender = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
