import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";

/**
 * careerDetails
 * @param req
 * @param res
 */
export const careerDetails = async (req, res, next) => {
  try {
    const reqBody = req.params;
    const uuid = reqBody.id ? reqBody.id : "";
    if (!uuid) throw StatusError.badRequest(res.__("Invalid id"));
    const checkRecordId = await model.job.count({
      where: { uuid: uuid, status: "active", job_status: "open" },
    });
    if (checkRecordId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    let resultData = {};
    const condition = { uuid: uuid, status: "active", job_status: "open" };
    const attributes = [
      "uuid",
      ["title", "job_title"],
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
    ];

    resultData = await model.job.findOne({
      attributes: attributes,
      where: condition,
    });
    if (resultData) {
      if (resultData.is_salary_not_disclosed == "yes") {
        resultData.salary = "Not disclosed";
        delete resultData.dataValues.currency_name;
      }
      delete resultData.dataValues.is_salary_not_disclosed;
    }

    res.ok(resultData ? resultData : {});
  } catch (error) {
    next(error);
  }
};
