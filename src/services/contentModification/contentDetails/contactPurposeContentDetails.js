import model from "../../../models/index.js";

export const contactPurposeContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "contact_purpose_id",
    "uuid",
    "name",
    "slug_name",
    "status",
    "created_at",
    "earlier_data",
  ];

  const tempContactPurpose = await model.tempContactPurpose.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempContactPurpose ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempContactPurpose ?? {};
    resultData.previous_data = tempContactPurpose.earlier_data
      ? JSON.parse(tempContactPurpose.earlier_data)
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.contact_purpose_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempContactPurpose ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
