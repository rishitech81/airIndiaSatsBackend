import { celebrate, Joi } from "celebrate";

export const saveClienteleAboutText = celebrate({
  body: Joi.object({
    id: Joi.number().optional().allow("", null),
    heading_txt: Joi.string().optional().allow("", null),
    sub_heading_txt: Joi.string().optional().allow("", null),
  }),
});
