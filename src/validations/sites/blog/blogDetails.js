import { celebrate, Joi } from "celebrate";
export const blogDetails = celebrate({
  params: Joi.object({
    id: Joi.string().required(),
  }),
});
