import { celebrate, Joi } from "celebrate";

export const checkPermission = celebrate({
  body: Joi.object({
    sec: Joi.string()
      .required()
      .valid(
        "activity_log",
        "award",
        "career",
        "clientele",
        "content_approval",
        "credential",
        "dashboard",
        "enquiry",
        "gallery",
        "news_event",
        "pages",
        "service",
        "setting",
        "success_story",
        "team",
        "tender",
        "user",
      ),
    sub_sec: Joi.string()
      .optional()
      .allow("", null)
      .valid(
        "about_us",
        "award",
        "career",
        "clientele",
        "contact_purpose",
        "contact_us",
        "credential",
        "faq",
        "gallery",
        "home",
        "more_about_us",
        "news_event",
        "role_permission",
        "service",
        "site_setting",
        "static_page",
        "success_story",
        "tender",
      ),
    action: Joi.string()
      .optional()
      .allow("", null)
      .valid("add", "edit", "view", "list", "delete", "status_change"),
  }),
});
