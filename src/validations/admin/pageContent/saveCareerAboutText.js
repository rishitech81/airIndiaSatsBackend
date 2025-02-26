import { celebrate, Joi } from "celebrate";

export const saveCareerAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    heading_txt: Joi.string().optional().allow("", null),
    sub_heading_txt: Joi.string().optional().allow("", null),
    role_data: Joi.string().optional().allow("", null),
    role_data_txt: Joi.string().optional().allow("", null),
    location_data: Joi.string().optional().allow("", null),
    location_data_txt: Joi.string().optional().allow("", null),
    txt_heading_1: Joi.string().optional().allow("", null),
    text_1: Joi.string().optional().allow("", null),
    hr_email: Joi.string().optional().allow("", null),
  }),
});
