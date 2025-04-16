import model from "../../../models/index.js";

export const credentialCertificateContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "certificate_id",
    "uuid",
    ["name", "certificate_name"],
    "status",
    "list_order",
    "created_at",
    "earlier_data",
  ];

  const tempCertificate = await model.tempCertificate.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempCertificate ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempCertificate ?? {};
    resultData.previous_data = tempCertificate.earlier_data
      ? JSON.parse(tempCertificate.earlier_data)
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.certificate_id = resultData.previous_data.id;
      resultData.previous_data.certificate_name = resultData.previous_data.previous_data.name;
      delete resultData.previous_data.id;
      delete resultData.previous_data.name;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempCertificate ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
