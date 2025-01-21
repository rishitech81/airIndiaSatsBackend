import { celebrate, Joi } from "celebrate";
export const blogDetails = celebrate({
  query: Joi.object({
    blog_id: Joi.string().required(),
  }),
});
