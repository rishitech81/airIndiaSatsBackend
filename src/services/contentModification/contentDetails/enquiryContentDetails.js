import model from "../../../models/index.js";
import { col } from "sequelize";

export const enquiryContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    ["contact_us_id", "enquiry_id"],
    "name",
    "email",
    "message",
    "has_read",
    "country_id",
    [col("country.country_name"), "country_name"],
    "purpose_type_id",
    [col("contactPurpose.name"), "purpose_type"],
    "remarks",
    "company_name",
    "created_at",
    "earlier_data",
  ];

  const includeQuery = [
    {
      model: model.country,
      attributes: [],
      //where: { status: "active" },
      required: false,
    },
    {
      model: model.contactPurpose,
      attributes: [],
      required: false,
    },
  ];

  const tempContactUs = await model.tempContactUs.findOne({
    attributes: attributes,
    where: { id: tempId },
    include: includeQuery,
  });
  if (status == "add") {
    resultData.changes_data = tempContactUs ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempContactUs ?? {};
    resultData.previous_data = tempContactUs.earlier_data
      ? JSON.parse(tempContactUs.earlier_data)
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.enquiry_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempContactUs ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
