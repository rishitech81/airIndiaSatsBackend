import { celebrate, Joi } from "celebrate";

export const editInquiry = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    remark: Joi.string().required(),
    has_read: Joi.string().required().allow("y", "n"),
  }),
});
