import { celebrate, Joi } from "celebrate";

export const savePageBanner = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    page_name: Joi.string().required().valid("service", "success_story"),
    display_text: Joi.string().optional().allow("", null),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().optional().allow("", null),
  }),
});
