import { celebrate, Joi } from "celebrate";

export const cmsDetails = celebrate({
  query: Joi.object({
    //page_type: Joi.string().required(),
    page_id: Joi.number().required(),
  }),
});
