import { celebrate, Joi } from "celebrate";

export const saveAboutAirIndiaSats = celebrate({
  body: Joi.object({
    id: Joi.number().allow("", null).optional(),
    heading_text_1: Joi.string().allow("", null).optional(),
    heading_text_2: Joi.string().allow("", null).optional(),
    description: Joi.string().allow("", null).optional(),
    gse_fleet_label_val: Joi.string().allow("", null).optional(),
    gse_fleet_label_name: Joi.string().allow("", null).optional(),
    tons_of_cargo_label_val: Joi.string().allow("", null).optional(),
    tons_of_cargo_label_name: Joi.string().allow("", null).optional(),
    employees_label_val: Joi.string().allow("", null).optional(),
    employees_label_name: Joi.string().allow("", null).optional(),
  }),
});
