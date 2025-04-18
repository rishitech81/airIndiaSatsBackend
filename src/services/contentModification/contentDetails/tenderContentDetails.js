import model from "../../../models/index.js";
import { col, fn } from "sequelize";

export const tenderContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "tender_id",
    "uuid",
    "tender_category_id",
    [col("tenderCategory.name"), "category_name"],
    ["name", "tender_name"],
    "tender_no",
    "description",
    "start_at",
    "end_at",
    [fn("REPLACE", col("attachment"), `public/uploads/`, `public/`), "attachment"],
    "corrigendum_tender",
    "corrigendum_start_at",
    "corrigendum_end_at",
    [
      fn("REPLACE", col("corrigendum_attachment"), `public/uploads/`, `public/`),
      "corrigendum_attachment",
    ],
    "tender_status",
    "status",
    "list_order",
    "created_at",
    "earlier_data",
  ];
  const includeQuery = [
    {
      model: model.tenderCategory,
      attributes: [],
      //where: { status: "active" },
      required: true,
    },
  ];
  const tempTender = await model.tempTender.findOne({
    attributes: attributes,
    where: { id: tempId },
    include: includeQuery,
  });
  if (status == "add") {
    resultData.changes_data = tempTender ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempTender ?? {};
    resultData.previous_data = tempTender.earlier_data ? JSON.parse(tempTender.earlier_data) : {};
    if (resultData.previous_data) {
      resultData.previous_data.attachment = resultData.previous_data.attachment.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.corrigendum_attachment =
        resultData.previous_data.corrigendum_attachment.replace("public/uploads/", "public/");
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.tender_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempTender ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
