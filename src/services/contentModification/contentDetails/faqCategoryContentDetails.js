import model from "../../../models/index.js";

export const faqCategoryContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "faq_category_id",
    ["name", "category_name"],
    "slug_name",
    "list_order",
    "status",
    "created_at",
    "earlier_data",
  ];
  const tempFaqCategory = await model.tempFaqCategory.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempFaqCategory ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempFaqCategory ?? {};
    resultData.previous_data = tempFaqCategory.earlier_data
      ? JSON.parse(tempFaqCategory.earlier_data)
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.faq_category_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempFaqCategory ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
