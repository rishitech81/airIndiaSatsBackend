import model from "../../../models/index.js";
import { generalHelper } from "../../../helpers/index.js";
import { Sequelize, fn, col } from "sequelize";

export const jobApplicantContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "job_applicant_id",
    "job_id",
    "applicant_name",
    "applicant_email",
    "applicant_mobile",
    "applicant_address",
    "applicant_experience",
    "applicant_details",
    "file_name",
    [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    "status",
    "applicant_status",
    "remarks",
    "is_available_face_to_face",
    "is_ready_to_relocate",
    "highest_qualifiction",
    "name_of_institute",
    //"date_of_completion",
    [Sequelize.literal(`DATE_FORMAT(date_of_completion, '%d-%m-%Y')`), "date_of_completion"],
    "company_name",
    "position_holding",
    //"last_working_day",
    [Sequelize.literal(`DATE_FORMAT(last_working_day, '%d-%m-%Y')`), "last_working_day"],
    "reason_of_leaving",
    "created_at",
    "earlier_data",
  ];

  const tempJobApplicant = await model.tempJobApplicant.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  let jobName = "";
  let jobNo = "";
  if (tempJobApplicant && tempJobApplicant.job_id) {
    const job = await model.job.findOne({
      where: { id: tempJobApplicant.job_id },
    });
    jobName = job && job.title ? job.title : "";
    jobNo = job && job.job_no ? job.job_no : "";
  }
  const jobApplicantStatusList = await generalHelper.jobApplicantStatusList();
  if (status == "add") {
    resultData.changes_data = tempJobApplicant ?? {};
    resultData.changes_data.dataValues.applicant_status_text =
      !tempJobApplicant.dataValues && !tempJobApplicant.dataValues.applicant_status
        ? ""
        : (jobApplicantStatusList[tempJobApplicant.dataValues.applicant_status] ?? "");
    resultData.changes_data.dataValues.job_name = jobName;
    resultData.changes_data.dataValues.job_no = jobNo;
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempJobApplicant ?? {};
    resultData.changes_data.dataValues.applicant_status_text =
      !tempJobApplicant.dataValues && !tempJobApplicant.dataValues.applicant_status
        ? ""
        : (jobApplicantStatusList[tempJobApplicant.dataValues.applicant_status] ?? "");
    resultData.changes_data.dataValues.job_name = jobName;
    resultData.changes_data.dataValues.job_no = jobNo;

    resultData.previous_data = tempJobApplicant.earlier_data
      ? JSON.parse(tempJobApplicant.earlier_data)
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.job_applicant_id = resultData.previous_data.id;
      resultData.previous_data.applicant_status_text = !resultData.previous_data.applicant_status
        ? ""
        : (jobApplicantStatusList[resultData.previous_data.applicant_status] ?? "");
      resultData.previous_data.job_name = jobName;
      resultData.previous_data.job_no = jobNo;
      resultData.previous_data.file_path = resultData.previous_data.file_path.replace(
        "public/uploads/",
        "public/",
      );
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempJobApplicant ?? {};
    resultData.previous_data.dataValues.applicant_status_text =
      !tempJobApplicant.dataValues && !tempJobApplicant.dataValues.applicant_status
        ? ""
        : (jobApplicantStatusList[tempJobApplicant.dataValues.applicant_status] ?? "");
    resultData.previous_data.job_name = jobName;
    resultData.previous_data.job_no = jobNo;
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
