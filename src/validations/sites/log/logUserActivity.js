import { celebrate, Joi } from "celebrate";

export const logUserActivity = celebrate({
  body: Joi.object({
    uuid: Joi.string().required(),
    type: Joi.string().required().valid("news"),
    user_session_id: Joi.string().required(),
    ip: Joi.string()
      .optional()
      .ip({
        version: ["ipv4", "ipv6"], // Specify the IP version(s) you want to allow
      })
      .allow("", null),
  }),
});
