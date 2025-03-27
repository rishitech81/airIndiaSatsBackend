import { StatusError } from "../../../config/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import model from "../../../models/index.js";
import fs from "fs";
import { Op } from "sequelize";
import { notificationService } from "../../../services/index.js";

/**
 * user request for job saveApplication
 * @param req
 * @param res
 * @param next
 */
export const saveApplication = async (req, res, next) => {
  try {
    const reqBody = req.body;
    if (!req.file) {
      throw StatusError.badRequest(res.__("resume file is required"));
    }
    // checking for country existance
    const checkJob = await model.job.findOne({
      where: { uuid: reqBody.job_id, status: "active", job_status: "open" },
    });

    if (!checkJob) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("job is not valid"));
    }
    // checking for contactPurpose existance
    const checkApplication = await model.jobApplicant.findOne({
      where: {
        job_id: checkJob.id,
        status: "active",
        [Op.or]: [
          { applicant_email: reqBody.applicant_email }, // Replace with the actual email value you want to check
          { applicant_mobile: reqBody.applicant_mobile }, // Replace with the actual mobile value you want to check
        ],
      },
    });
    if (checkApplication) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("You have already applied for this job"));
    }
    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }
    // prepare data for insertion
    let data = {
      job_id: checkJob.id,
      applicant_name: reqBody.applicant_name,
      applicant_email: reqBody.applicant_email,
      applicant_mobile: reqBody.applicant_mobile,
      applicant_address: reqBody.applicant_address,
      applicant_details: reqBody.applicant_details ?? null,
      applicant_experience: reqBody.applicant_experience ? reqBody.applicant_experience : null,
      is_available_face_to_face: reqBody.is_available_face_to_face,
      is_ready_to_relocate: reqBody.is_ready_to_relocate,
      highest_qualifiction: reqBody.highest_qualifiction,
      name_of_institute: reqBody.name_of_institute,
      date_of_completion: await customDateTimeHelper.changeDateFormat(
        reqBody.date_of_completion,
        "YYYY-MM-DD",
      ),
      company_name: reqBody.company_name ? reqBody.company_name : null,
      position_holding: reqBody.position_holding ? reqBody.position_holding : null,
      last_working_day: reqBody.last_working_day
        ? await customDateTimeHelper.changeDateFormat(reqBody.last_working_day, "YYYY-MM-DD")
        : null,
      reason_of_leaving: reqBody.reason_of_leaving ? reqBody.reason_of_leaving : null,
      applicant_status: "applied",
      file_name: fileName,
      file_path: fileLocation,
      status: "active",
      created_at: await customDateTimeHelper.getCurrentDateTime(),
    };
    // contact details insertion
    const result = await model.jobApplicant.create(data);
    if (result.id) {
      const param = {
        title: "A new application request received",
        item_id: result.id,
        item_description: `${data.applicant_name} has applied for the job ${checkJob.title}`,
        item: data,
        created_by: null,
        notification_type: "job_application",
      };
      await notificationService.generateNotification(param);
      res.ok({
        message: res.__("Successfully submitted"),
      });
    } else {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("serverError"));
    }
  } catch (error) {
    console.log(error);
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
