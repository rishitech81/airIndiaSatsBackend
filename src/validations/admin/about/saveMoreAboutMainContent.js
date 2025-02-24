import { celebrate, Joi } from "celebrate";

export const saveMoreAboutMainContent = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    heading_txt: Joi.string().allow("", null).optional(),
    sub_heading_txt: Joi.string().allow("", null).optional(),
    content_title: Joi.string().allow("", null).optional(),
    content_text_1: Joi.string().allow("", null).optional(),
    content_text_2: Joi.string().allow("", null).optional(),
    content_title_1: Joi.string().allow("", null).optional(),
    content_countable_value: Joi.string().allow("", null).optional(),
    content_description: Joi.string().allow("", null).optional(),
    content_1_title: Joi.string().allow("", null).optional(),
    content_1_text_1: Joi.string().allow("", null).optional(),
    content_1_text_2: Joi.string().allow("", null).optional(),
    content_1_title_1: Joi.string().allow("", null).optional(),
    content_1_countable_value: Joi.string().allow("", null).optional(),
    content_1_description: Joi.string().allow("", null).optional(),
    content_2_title: Joi.string().allow("", null).optional(),
    content_2_text_1: Joi.string().allow("", null).optional(),
    content_2_text_2: Joi.string().allow("", null).optional(),
    content_2_title_1: Joi.string().allow("", null).optional(),
    content_2_countable_value: Joi.string().allow("", null).optional(),
    content_2_description: Joi.string().allow("", null).optional(),
  }),
});
