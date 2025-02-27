import { celebrate, Joi } from "celebrate";

export const savePageMiddleAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    page_name: Joi.string().required().valid("service", "success_story"),
    heading: Joi.string().optional().allow("", null),
    description: Joi.string().optional().allow("", null),
    button_name: Joi.string().optional().allow("", null),
    details_link: Joi.string().optional().allow("", null),
  }),
});
