import { celebrate, Joi } from "celebrate";
export const contact = celebrate({
  body: Joi.object({
    email: Joi.string().required().email(),
    name: Joi.string().required(),
    company_name: Joi.string().optional().allow("",null),
    country_id: Joi.number().required(),
    purpose_type_id: Joi.number().required(),
    message: Joi.string().required(),
  }),
});
