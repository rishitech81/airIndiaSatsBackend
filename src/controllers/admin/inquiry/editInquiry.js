import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * editInquiry
 * @param req
 * @param res
 */
export const editInquiry = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : "";
    // check for id existance in table
    const isExists = await model.contactUs.findOne({
      attributes: ["id"],
      where: {
        id: id,
      },
    });
    if (!isExists) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let requestDetails = {
      remarks: reqBody.remark ?? null,
      has_read: reqBody.has_read,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [upResp] = await model.contactUs.update(requestDetails, {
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
