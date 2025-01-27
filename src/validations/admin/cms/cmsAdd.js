import { celebrate, Joi } from "celebrate";

export const cmsAdd = celebrate({
  body: Joi.object({
    page_type: Joi.string().required().valid("terms-conditions", "privacy-policies"),
    title: Joi.string().required(),
    //date: Joi.date().iso().required(),
    content: Joi.string().required()
  }),
});
