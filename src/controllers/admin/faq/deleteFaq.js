import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * deleteFaq
 * @param req
 * @param res
 */
export const deleteFaq = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const faqId = reqBody.id ? reqBody.id : "";

    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));

    if (!faqId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.faq.count({
      where: { id: faqId },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    const desRes = await model.faq.destroy({
      where: { id: faqId },
    });
    
    if (desRes > 0) {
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
