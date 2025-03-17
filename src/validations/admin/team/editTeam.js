import { celebrate, Joi } from "celebrate";

export const editTeam = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    member_name: Joi.string().required(),
    designation: Joi.string().required(),
    description: Joi.string().required(),
    facebook_link: Joi.string().allow(null, "").optional(),
    linkedin_link: Joi.string().allow(null, "").optional(),
    twitter_link: Joi.string().allow(null, "").optional(),
    status: Joi.string().required().allow("active", "inactive"),
    file: Joi.string().allow(null, "").optional(),
  }),
});
