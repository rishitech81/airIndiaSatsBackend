import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const changePassword = celebrate({
  body: Joi.object({
    user_id: Joi.number().optional().allow("", null),
    old_password: Joi.string().required(),
    new_password: Joi.string()
      .required()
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
    confirm_password: Joi.string()
      .required()
      .allow("", null)
      .min(8)
      .max(15)
      .valid(Joi.ref('new_password')) // Ensures it matches new_password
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
      })
  }),
});
