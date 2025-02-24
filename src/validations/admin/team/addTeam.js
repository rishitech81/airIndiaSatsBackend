import { celebrate, Joi } from "celebrate";

export const addTeam = celebrate({
  body: Joi.object({
    member_name: Joi.string().required(),
    designation: Joi.string().required(),
    description: Joi.string().required(),
    facebook_link: Joi.string().allow(null).allow("").optional(),
    linkedin_link: Joi.string().allow(null).allow("").optional(),
    twitter_link: Joi.string().allow(null).allow("").optional(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
