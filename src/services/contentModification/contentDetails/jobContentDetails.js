import model from "../../../models/index.js";

export const jobContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "job_id",
    "uuid",
    "title",
    "job_no",
    "experience_level",
    "job_location",
    "job_type",
    "year_of_experience",
    "work_mode",
    "language_known",
    "salary",
    "currency_name",
    "is_salary_not_disclosed",
    "no_of_vacancy",
    "responsibilities",
    "requirements",
    "is_urgently_needed",
    "job_status",
    "status",
    "list_order",
    "created_at",
    "earlier_data",
  ];

  const tempJob = await model.tempJob.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempJob ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempJob ?? {};
    resultData.previous_data = tempJob.earlier_data ? JSON.parse(tempJob.earlier_data) : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.job_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempJob ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
