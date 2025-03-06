import { celebrate, Joi } from "celebrate";

export const cmsDetails = celebrate({
  body: Joi.object({
    //page_type: Joi.string().required(),
    page_id: Joi.number().required(),
  }),
});
