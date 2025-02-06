import { celebrate, Joi } from "celebrate";

export const deleteAward = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
