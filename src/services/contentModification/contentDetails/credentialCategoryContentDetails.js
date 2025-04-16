import model from "../../../models/index.js";

export const credentialCategoryContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "credential_category_id",
    "uuid",
    ["name", "category_name"],
    "slug_name",
    "status",
    "list_order",
    "created_at",
    "earlier_data",
  ];

  const tempCredentialCategory = await model.tempCredentialCategory.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempCredentialCategory ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempCredentialCategory ?? {};
    resultData.previous_data = tempCredentialCategory.earlier_data
      ? JSON.parse(tempCredentialCategory.earlier_data)
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.credential_category_id = resultData.previous_data.id;
      resultData.previous_data.category_name = resultData.previous_data.previous_data.name;
      delete resultData.previous_data.id;
      delete resultData.previous_data.name;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempCredentialCategory ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
