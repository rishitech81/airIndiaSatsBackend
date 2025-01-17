import { celebrate, Joi } from "celebrate";
import { validationHelper } from "../../../helpers/index.js";

export const updateSetting = celebrate({
  body: Joi.object({
    site_name: Joi.string().required(),
    site_email: Joi.string().email().required(),
    site_mobile: Joi.string().allow(null).allow("").optional(),
    site_logo: Joi.string().allow(null).allow("").optional(),
    site_address: Joi.string().allow(null).allow("").optional(),
    mission: Joi.string().allow(null).allow("").optional(),
    vision: Joi.string().allow(null).allow("").optional(), // Changed from 'vission' to 'vision'
    gse_fleet_count: Joi.number().integer().min(0),
    tons_of_cargo_count: Joi.number().integer().min(0),
    employees_count: Joi.number().integer().min(0),
    status: Joi.string().valid("active", "inactive", "deleted").default("active"),
  }),
});
