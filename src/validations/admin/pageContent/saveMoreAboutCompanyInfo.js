import { celebrate, Joi } from "celebrate";

export const saveMoreAboutCompanyInfo = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    heading_txt: Joi.string().allow("", null).optional(),
    sub_heading_txt: Joi.string().allow("", null).optional(),
    rating: Joi.number().allow("", null).optional(),
    trans_mode_data: Joi.string().allow("", null).optional(),
    trans_mode_data_txt: Joi.string().allow("", null).optional(),
    customer_data: Joi.string().allow("", null).optional(),
    customer_data_txt: Joi.string().allow("", null).optional(),
    cer_merit_data: Joi.string().allow("", null).optional(),
    cer_merit_data_txt: Joi.string().allow("", null).optional(),
  }),
});
