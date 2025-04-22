import model from "../../../models/index.js";
import { col, fn } from "sequelize";

export const serviceContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "service_id",
    "uuid",
    "name",
    "description",
    "caption_text",
    [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    [fn("REPLACE", col("detail_file_path"), `public/uploads/`, `public/`), "detail_file_path"],
    "why_caption",
    "why_introduction",
    "why_description",
    "why_reason_list",
    [fn("REPLACE", col("why_file_path"), `public/uploads/`, `public/`), "why_file_path"],
    "status",
    "list_order",
    "created_at",
    "earlier_data",
  ];

  const tempService = await model.tempService.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempService ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempService ?? {};
    resultData.previous_data = tempService.earlier_data ? JSON.parse(tempService.earlier_data) : {};
    if (resultData.previous_data) {
      resultData.previous_data.file_path = resultData.previous_data.file_path.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.detail_file_path = resultData.previous_data.detail_file_path
        ? resultData.previous_data.detail_file_path.replace("public/uploads/", "public/")
        : "";
      resultData.previous_data.why_file_path = resultData.previous_data.why_file_path
        ? resultData.previous_data.why_file_path.replace("public/uploads/", "public/")
        : "";
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.service_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempService ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
