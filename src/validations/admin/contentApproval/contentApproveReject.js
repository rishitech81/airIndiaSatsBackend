import { celebrate, Joi } from "celebrate";

export const contentApproveReject = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    temp_id: Joi.number().required(),
    comment: Joi.string().optional().allow("", null),
    content_status: Joi.string().required().allow("approved", "rejected"),
  }),
});
