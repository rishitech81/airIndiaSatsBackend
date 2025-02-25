import { celebrate, Joi } from "celebrate";

export const applicantList = celebrate({
  query: Joi.object({
    job_id: Joi.number().required(),
    applicant_status: Joi.string()
      .optional()
      .allow("", null)
      .valid(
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
    page: Joi.number().optional(),
    limit: Joi.number().optional(),
    name: Joi.string().optional().allow("", null),
    sort_by: Joi.string().optional().allow("", null).valid("name", "created_at"),
    sort_order: Joi.string().optional().allow("", null).valid("asc", "desc"),
  }),
});
