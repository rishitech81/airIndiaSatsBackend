import { celebrate, Joi } from "celebrate";

export const editPermission = celebrate({
  body: Joi.object({
    role_id: Joi.number().required(),
    permissions: Joi.array()
      .items(
        Joi.object({
          id: Joi.number().optional().allow("", null),
          permission_id: Joi.number().required(),
        }),
      )
      .required(),
  }),
});
