import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * deleteTeam
 * @param req
 * @param res
 */
export const deleteTeam = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const delId = reqBody.id ? reqBody.id : "";
    if (!delId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.team.count({
      where: { id: delId },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    const desRes = await model.team.destroy({
      where: { id: delId },
    });
    if (desRes > 0) {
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
