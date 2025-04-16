import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveJobContent = async (action, tempJob, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.job.max("list_order");
    let listOrder = (totalRecord ?? 0) + 1;
    let inputDetails = {
      uuid: tempJob.uuid ?? uuidv4(),
      title: !tempJob.title ? null : tempJob.title,
      job_no: !tempJob.job_no ? null : tempJob.job_no,
      experience_level: !tempJob.experience_level ? null : tempJob.experience_level,
      job_location: !tempJob.job_location ? null : tempJob.job_location,
      job_type: !tempJob.job_type ? null : tempJob.job_type,
      year_of_experience: !tempJob.year_of_experience ? null : tempJob.year_of_experience,
      work_mode: !tempJob.work_mode ? null : tempJob.work_mode,
      language_known: !tempJob.language_known ? null : tempJob.language_known,
      salary: !tempJob.salary ? null : tempJob.salary,
      currency_name: !tempJob.currency_name ? null : tempJob.currency_name,
      is_salary_not_disclosed: !tempJob.is_salary_not_disclosed
        ? "no"
        : tempJob.is_salary_not_disclosed,
      no_of_vacancy: !tempJob.no_of_vacancy ? null : tempJob.no_of_vacancy,
      responsibilities: !tempJob.responsibilities ? null : tempJob.responsibilities,
      requirements: !tempJob.requirements ? null : tempJob.requirements,
      is_urgently_needed: !tempJob.is_urgently_needed ? null : tempJob.is_urgently_needed,
      job_status: !tempJob.job_status ? null : tempJob.job_status,
      list_order: listOrder,
      status: !tempJob.status ? null : tempJob.status,
      created_at: tempJob.created_at,
      created_by: tempJob.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.job.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempJob.update(
        {
          team_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempJob.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      title: !tempJob.title ? null : tempJob.title,
      job_no: !tempJob.job_no ? null : tempJob.job_no,
      experience_level: !tempJob.experience_level ? null : tempJob.experience_level,
      job_location: !tempJob.job_location ? null : tempJob.job_location,
      job_type: !tempJob.job_type ? null : tempJob.job_type,
      year_of_experience: !tempJob.year_of_experience ? null : tempJob.year_of_experience,
      work_mode: !tempJob.work_mode ? null : tempJob.work_mode,
      language_known: !tempJob.language_known ? null : tempJob.language_known,
      salary: !tempJob.salary ? null : tempJob.salary,
      currency_name: !tempJob.currency_name ? null : tempJob.currency_name,
      is_salary_not_disclosed: !tempJob.is_salary_not_disclosed
        ? "no"
        : tempJob.is_salary_not_disclosed,
      no_of_vacancy: !tempJob.no_of_vacancy ? null : tempJob.no_of_vacancy,
      responsibilities: !tempJob.responsibilities ? null : tempJob.responsibilities,
      requirements: !tempJob.requirements ? null : tempJob.requirements,
      is_urgently_needed: !tempJob.is_urgently_needed ? null : tempJob.is_urgently_needed,
      job_status: !tempJob.job_status ? "closed" : tempJob.job_status,
      status: !tempJob.status ? null : tempJob.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.job.update(requestDetails, {
      where: { id: tempJob.job_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    const desRes = await model.job.destroy({
      where: { id: tempJob.job_id },
    });
    if (desRes > 0) {
      await model.jobApplicant.destroy({
        where: { job_id: tempJob.job_id },
      });
      retStr = true;
    }
  }
  return retStr;
};
