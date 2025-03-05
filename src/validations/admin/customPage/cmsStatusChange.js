import { celebrate, Joi } from "celebrate";

export const cmsStatusChange = celebrate({
  body: Joi.object({
    page_id: Joi.number().required(),
    status: Joi.string().required().valid("active", "inactive"),
  }),
});
