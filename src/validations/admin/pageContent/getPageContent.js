import { celebrate, Joi } from "celebrate";

export const getPageContent = celebrate({
  query: Joi.object({
    page_name: Joi.string()
      .required()
      .valid(
        "contact_us",
        "tender",
        "faq",
        "career",
        "awards",
        "service",
        "gallery",
        "success_story",
        "news_event",
        "clientele",
        "credentials",
      ),
  }),
});
