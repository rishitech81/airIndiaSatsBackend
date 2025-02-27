import { celebrate, Joi } from "celebrate";

export const saveMediaAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    page_name: Joi.string().required().valid("awards", "news_event"),
    heading_txt: Joi.string().optional().allow("", null),
    sub_heading_txt: Joi.string().optional().allow("", null),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    is_fdel_1: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().optional().allow("", null),
    file_1: Joi.string().optional().allow("", null),
  }),
});
