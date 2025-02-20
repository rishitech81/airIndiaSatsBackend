import { celebrate, Joi } from "celebrate";

export const tenderDetails = celebrate({
  params: Joi.object({
    id: Joi.number().required(),
  }),
});
