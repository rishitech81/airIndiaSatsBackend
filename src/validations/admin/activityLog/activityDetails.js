import { celebrate, Joi } from "celebrate";

export const activityDetails = celebrate({
  params: Joi.object({
    id: Joi.string().required(),
  }),
});
