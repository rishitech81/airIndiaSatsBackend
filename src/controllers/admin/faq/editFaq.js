import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * editFaq
 * @param req
 * @param res
 */
export const editFaq = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const faqId = reqBody.id ? reqBody.id : "";

    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));

    if (!faqId) throw StatusError.badRequest(res.__("Invalid id"));

    // checking for faqCategory existance
    const faqCategory = await model.faqCategory.findOne({
      where: { id: reqBody.category_id, status: "active" },
    });
    if (!faqCategory) throw StatusError.badRequest(res.__("Faq category is not valid"));

    // check for faq id existance in table
    const isExists = await model.faq.findOne({
      attributes: ["id", "created_by"],
      where: {
        id: faqId,
      },
    });

    if (!isExists) throw StatusError.badRequest(res.__("Invalid id"));

    // edit details
    let reqDetails = {
      faq_category_id: reqBody.category_id,
      question: reqBody.question ?? null,
      answer: reqBody.answer ?? null,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [resUp] = await model.faq.update(reqDetails, {
      where: { id: faqId },
    });

    if (resUp > 0) {
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    next(error);
  }
};
