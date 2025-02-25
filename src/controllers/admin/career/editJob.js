import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * editJob
 * @param req
 * @param res
 */
export const editJob = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : "";
    // check for id existance in table
    const isExists = await model.job.findOne({
      attributes: ["id", "title", "created_by", "file_path"],
      where: {
        id: id,
      },
    });
    if (!isExists) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let requestDetails = {
      title: reqBody.title ?? null,
      job_no: reqBody.job_no ?? null,
      experience_level: reqBody.experience_level ?? null,
      job_location: reqBody.job_location ?? null,
      job_type: reqBody.job_type ?? null,
      year_of_experience: reqBody.year_of_experience ?? null,
      work_mode: reqBody.work_mode ?? null,
      language_known: reqBody.language_known ?? null,
      salary: reqBody.salary ?? null,
      currency_name: reqBody.currency_name ?? null,
      is_salary_not_disclosed: reqBody.is_salary_not_disclosed ?? "no",
      no_of_vacancy: reqBody.no_of_vacancy ?? null,
      responsibilities: reqBody.responsibilities ?? null,
      requirements: reqBody.requirements ?? null,
      is_urgently_needed: reqBody.is_urgently_needed ?? null,
      job_status: reqBody.job_status ?? "closed",
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [upResp] = await model.job.update(requestDetails, {
      where: { id: id },
    });

    if (upResp > 0) {
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
