import model from "../../../models/index.js";
import { Op } from "sequelize";
import { StatusError } from "../../../config/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";

/**
 * deleteAward
 * @param req
 * @param res
 */
export const deleteAward = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const awardId = reqBody.id ? reqBody.id : "";
    if (!awardId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkRecordId = await model.award.count({
      where: { id: awardId },
    });
    if (checkRecordId == 0) throw StatusError.badRequest(res.__("Invalid id"));
    const loginUserId = req.userDetails.userId;

    const desResp = await model.award.destroy({
      where: { id: awardId },
    });
    
    if (desResp > 0) {
      await model.awardImage.destroy({
        where: { award_id: awardId },
      });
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
