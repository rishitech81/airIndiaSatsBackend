import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * deleteInquiry
 * @param req
 * @param res
 */
export const deleteInquiry = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const id = reqBody.id ? reqBody.id : "";
    if (!id) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.contactUs.count({
      where: { id: id },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    const desRes = await model.contactUs.destroy({
      where: { id: id },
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
