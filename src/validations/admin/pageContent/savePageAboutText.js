import { celebrate, Joi } from "celebrate";

export const savePageAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    page_name: Joi.string().required().valid("service", "success_story"),
    heading_txt: Joi.string().optional().allow("", null),
    heading_txt_1: Joi.string().optional().allow("", null),
    description: Joi.string().optional().allow("", null),
    count_data: Joi.string().optional().allow("", null),
    count_data_txt: Joi.string().optional().allow("", null),
    count_data_1_data: Joi.string().optional().allow("", null),
    count_data_1_txt: Joi.string().optional().allow("", null),
    count_data_2_data: Joi.string().optional().allow("", null),
    count_data_2_txt: Joi.string().optional().allow("", null),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().optional().allow("", null),
  }),
});
