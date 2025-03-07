import { celebrate, Joi } from "celebrate";

export const saveApplication = celebrate({
  body: Joi.object({
    job_id: Joi.string().required(),
    applicant_name: Joi.string().required(),
    applicant_email: Joi.string().required().email(),
    applicant_mobile: Joi.string().required(),
    applicant_address: Joi.string().required(),
    applicant_details: Joi.string().optional().allow("", null),
    applicant_experience: Joi.string().optional().allow("", null),
    is_available_face_to_face: Joi.string().required().allow("y", "n"),
    is_ready_to_relocate: Joi.string().required().allow("y", "n"),
    highest_qualifiction: Joi.string().required(),
    name_of_institute: Joi.string().required(),
    date_of_completion: Joi.date().iso().required(),
    company_name: Joi.string().optional().allow("", null),
    position_holding: Joi.string().optional().allow("", null),
    last_working_day: Joi.date().iso().optional().allow("", null),
    reason_of_leaving: Joi.string().optional().allow("", null),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
