import model from "../../../models/index.js";
import { col } from "sequelize";

export const faqContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "faq_id",
    "faq_category_id",
    "question",
    "answer",
    [col("faqCategory.name"), "category_name"],
    "list_order",
    "status",
    "created_at",
    "earlier_data",
  ];
  const includeQuery = [
    {
      model: model.faqCategory,
      attributes: [],
      required: true,
    },
  ];
  const tempFaq = await model.tempFaq.findOne({
    attributes: attributes,
    where: { id: tempId },
    include: includeQuery,
  });
  if (status == "add") {
    resultData.changes_data = tempFaq ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempFaq ?? {};
    resultData.previous_data = tempFaq.earlier_data ? JSON.parse(tempFaq.earlier_data) : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.faq_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
      delete resultData.previous_data.faqCategory;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempFaq ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
