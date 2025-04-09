import { celebrate, Joi } from "celebrate";

export const editService = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    name: Joi.string().required(),
    caption_text: Joi.string().required(),
    description: Joi.string().required(),
    why_caption: Joi.string().allow("", null).optional(),
    why_introduction: Joi.string().allow("", null).optional(),
    why_description: Joi.string().allow("", null).optional(),
    // why_reason_list: Joi.array()
    //   .items(
    //     Joi.object({
    //       title: Joi.string().required(),
    //       description: Joi.string().required(),
    //     }),
    //   )
    //   .allow("", null)
    //   .optional(),
    why_reason_list: Joi.string().allow("", null).optional(),
    status: Joi.string().required().allow("active", "inactive"),
    is_fdel_d: Joi.string().valid("y", "n").allow("", null).optional(),
    is_fdel_y: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().allow(null).allow("").optional(),
    detail_file: Joi.string().allow(null).allow("").optional(),
    why_file: Joi.string().allow(null).allow("").optional(),
  }),
});
