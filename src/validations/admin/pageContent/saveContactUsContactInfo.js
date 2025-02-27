import { celebrate, Joi } from "celebrate";

export const saveContactUsContactInfo = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    title: Joi.string().optional().allow("", null),
    heading_txt: Joi.string().optional().allow("", null),
    sub_heading_txt: Joi.string().optional().allow("", null),
    phone: Joi.string().optional().allow("", null),
    mobile: Joi.string().optional().allow("", null),
    fax: Joi.string().optional().allow("", null),
    email: Joi.string().optional().allow("", null),
    main_office_address: Joi.string().optional().allow("", null),
    map_link: Joi.string().optional().allow("", null),
  }),
});
