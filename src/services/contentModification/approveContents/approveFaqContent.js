import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveFaqContent = async (action, tempFaq, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalFaqs = await model.faq.max("list_order", {
      where: { faq_category_id: tempFaq.category_id },
    });
    let listOrder = (totalFaqs ?? 0) + 1;
    let inputDetails = {
      uuid: tempFaq.uuid ?? uuidv4(),
      faq_category_id: !tempFaq.faq_category_id ? null : tempFaq.faq_category_id,
      question: !tempFaq.question ? null : tempFaq.question,
      answer: !tempFaq.answer ? null : tempFaq.answer,
      list_order: listOrder,
      status: !tempFaq.status ? null : tempFaq.status,
      created_at: tempFaq.created_at,
      created_by: tempFaq.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.faq.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempFaq.update(
        {
          faq_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempFaq.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      faq_category_id: !tempFaq.faq_category_id ? null : tempFaq.faq_category_id,
      question: !tempFaq.question ? null : tempFaq.question,
      answer: !tempFaq.answer ? null : tempFaq.answer,
      status: !tempFaq.status ? null : tempFaq.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.faq.update(requestDetails, {
      where: { id: tempFaq.faq_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    const desRes = await model.faq.destroy({
      where: { id: tempFaq.faq_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
