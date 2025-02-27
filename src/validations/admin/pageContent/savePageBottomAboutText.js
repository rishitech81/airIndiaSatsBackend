import { celebrate, Joi } from "celebrate";

export const savePageBottomAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    page_name: Joi.string().required().valid("service", "success_story"),
    heading: Joi.string().optional().allow("", null),
    sub_heading_txt: Joi.string().optional().allow("", null),
    list_content_title: Joi.string().optional().allow("", null),
    list_content_text_1: Joi.string().optional().allow("", null),
    list_content_1_title: Joi.string().optional().allow("", null),
    list_content_1_text_1: Joi.string().optional().allow("", null),
    list_content_2_title: Joi.string().optional().allow("", null),
    list_content_2_text_1: Joi.string().optional().allow("", null),
    list_content_3_title: Joi.string().optional().allow("", null),
    list_content_3_text_1: Joi.string().optional().allow("", null),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    is_fdel_1: Joi.string().valid("y", "n").allow("", null).optional(),
    is_fdel_2: Joi.string().valid("y", "n").allow("", null).optional(),
    is_fdel_3: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().optional().allow("", null),
    file_1: Joi.string().optional().allow("", null),
    file_2: Joi.string().optional().allow("", null),
    file_3: Joi.string().optional().allow("", null),
  }),
});
