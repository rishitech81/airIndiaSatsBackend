import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * applicantStatusUpdate
 * @param req
 * @param res
 */
export const applicantStatusUpdate = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : "";
    const jobId = reqBody.job_id ? reqBody.job_id : "";
    // check for id existance in table
    const isExists = await model.jobApplicant.findOne({
      attributes: ["id"],
      where: {
        id: id,
        job_id: jobId,
      },
    });
    if (!isExists) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let requestDetails = {
      applicant_status: reqBody.applicant_status ?? null,
      remarks: reqBody.remarks ?? null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [upResp] = await model.jobApplicant.update(requestDetails, {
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
    next(error);
  }
};
