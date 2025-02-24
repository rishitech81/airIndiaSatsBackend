import { celebrate, Joi } from "celebrate";

export const cmsStatusChange = celebrate({
  body: Joi.object({
    page_type: Joi.string().required().valid("terms-conditions", "privacy-policies"),
    page_id: Joi.number().required(),
    status: Joi.string().required().valid("active", "inactive"),
  }),
});
