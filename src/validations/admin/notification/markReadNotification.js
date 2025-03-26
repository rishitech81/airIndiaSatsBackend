import { celebrate, Joi } from "celebrate";

export const markReadNotification = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
  }),
});
