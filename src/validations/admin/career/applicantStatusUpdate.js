import { celebrate, Joi } from "celebrate";

export const applicantStatusUpdate = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    job_id: Joi.number().required(),
    remarks: Joi.string().allow(null).allow("").optional(),
    applicant_status: Joi.string()
      .required()
      .allow(
        "applied",
        "under_review",
        "shortlisted",
        "interview_scheduled",
        "interviewed",
        "offer_extended",
        "accepted",
        "rejected",
        "on_hold",
      ),
  }),
});
