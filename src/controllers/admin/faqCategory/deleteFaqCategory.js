import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * deleteFaqCategory
 * @param req
 * @param res
 */
export const deleteFaqCategory = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const faqCategoryId = reqBody.id ? reqBody.id : "";

    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));

    if (!faqCategoryId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.faqCategory.count({
      where: { id: faqCategoryId },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    const desRes = await model.faqCategory.destroy({
      where: { id: faqCategoryId },
    });
    
    if (desRes > 0) {
      await model.faq.destroy({
        where: { faq_category_id: faqCategoryId },
      });
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
