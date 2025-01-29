import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { v4 as uuidv4 } from "uuid";

/**
 * addFaq
 * @param req
 * @param res
 */
export const addFaq = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));
   // checking for faqCategory existance
    const faqCategory = await model.faqCategory.findOne({ where: { id: reqBody.category_id, status:"active" } });
    if (!faqCategory) throw StatusError.badRequest(res.__("Faq category is not valid"));

    const totalFaqs = await model.faq.max("list_order",{where:{faq_category_id:reqBody.category_id}});
    let listOrder = (totalFaqs??0)+1;
    // add details
    const inputDetails = {
      uuid: uuidv4(),
      faq_category_id: reqBody.category_id,
      question: reqBody.question??null,
      answer: reqBody.answer??null,
      list_order: listOrder,
      status: reqBody.status,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: loginUserId,
    };

    const insRes = await model.faq.create(inputDetails);

    if (insRes && insRes.id > 0) {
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
