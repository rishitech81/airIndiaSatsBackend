import model from "../../../models/index.js";
import { col, fn } from "sequelize";

export const credentialContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "credential_id",
    "uuid",
    "title",
    "credential_category_id",
    [col("credentialCategory.name"), "category_name"],
    [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    "status",
    "list_order",
    "created_at",
    "earlier_data",
  ];
  const includeQuery = [
    {
      model: model.credentialCategory,
      required: true,
    },
  ];
  const tempCredential = await model.tempCredential.findOne({
    attributes: attributes,
    include: includeQuery,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempCredential ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempCredential ?? {};
    resultData.previous_data = tempCredential.earlier_data
      ? JSON.parse(tempCredential.earlier_data)
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.file_path = resultData.previous_data.file_path.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.credential_id = resultData.previous_data.id;
      resultData.previous_data.category_name = resultData.previous_data.credentialCategory.name;
      delete resultData.previous_data.id;
      delete resultData.previous_data.credentialCategory;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempCredential ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
