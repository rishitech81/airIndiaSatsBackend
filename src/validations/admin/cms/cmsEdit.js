import { celebrate, Joi } from "celebrate";

export const cmsEdit = celebrate({
  body: Joi.object({
    page_type: Joi.string().required().valid("terms-conditions", "privacy-policies"),
    page_id: Joi.number().required(),
    title: Joi.string().required(),
    //date: Joi.date().iso().required(),
    content: Joi.string().required()
  }),
});
