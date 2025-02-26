import { celebrate, Joi } from "celebrate";

export const addTender = celebrate({
  body: Joi.object({
    tender_category_id: Joi.number().required(),
    tender_name: Joi.string().required(),
    tender_no: Joi.string().required(),
    description: Joi.string().required(),
    start_at: Joi.date().iso().required(),
    end_at: Joi.date().iso().greater(Joi.ref("start_at")).required(),
    file: Joi.string().allow(null).allow("").optional(),
    corrigendum_tender: Joi.string().required().allow("yes", "no"),
    // corrigendum_start_at: Joi.date().iso().allow(null).allow("").optional(),
    // corrigendum_end_at: Joi.date()
    //   .iso()
    //   .greater(Joi.ref("corrigendum_start_at"))
    //   .allow(null)
    //   .allow("")
    //   .optional(),
    corrigendum_start_at: Joi.string().allow(null).allow("").optional(),
    corrigendum_end_at: Joi.string().allow(null).allow("").optional(),
    file_co: Joi.string().allow(null).allow("").optional(),
    tender_status: Joi.string().required().allow("open", "closed"),
    status: Joi.string().required().allow("active", "inactive"),
  }),
});
