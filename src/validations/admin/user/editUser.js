import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const editUser = celebrate({
  body: Joi.object({
    id: Joi.number().required(),
    role_id: Joi.number().required(),
    name: Joi.string().required(),
    status: Joi.string().required().allow("active", "inactive", "withdrawal"),
    password: Joi.string()
      .optional()
      .allow("", null)
      .min(8)
      .max(15)
      .custom((value) => {
        if (value) {
          const validateRes = validationHelper.adminPasswordRule(value);
          if (validateRes === true) {
            return value;
          } else {
            throw new Error(`${validateRes}`);
          }
        } else {
          return value;
        }
      }),
    is_fdel: Joi.string().valid("y", "n").allow("", null).optional(),
    file: Joi.string().allow(null).allow("").optional(),
  }),
});
