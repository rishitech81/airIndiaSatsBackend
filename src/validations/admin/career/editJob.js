import { celebrate, Joi } from "celebrate";

export const editJob = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    title: Joi.string().required(),
    job_no: Joi.string().required(),
    experience_level: Joi.string().allow(null).allow("").optional(),
    job_location: Joi.string().allow(null).allow("").optional(),
    job_type: Joi.string().allow(null).allow("").optional(),
    year_of_experience: Joi.string().allow(null).allow("").optional(),
    work_mode: Joi.string().allow(null).allow("").optional(),
    language_known: Joi.string().allow(null).allow("").optional(),
    salary: Joi.number().allow(null).allow("").optional(),
    currency_name: Joi.string().allow(null).allow("").optional(),
    is_salary_not_disclosed: Joi.string().required().allow("yes", "no"),
    no_of_vacancy: Joi.number().allow(null).allow("").optional(),
    responsibilities: Joi.string().allow(null).allow("").optional(),
    requirements: Joi.string().allow(null).allow("").optional(),
    is_urgently_needed: Joi.string().required().allow("yes", "no"),
    job_status: Joi.string().required().allow("open", "closed"),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
