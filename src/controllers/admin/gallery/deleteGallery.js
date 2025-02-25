import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * deleteGallery
 * @param req
 * @param res
 */
export const deleteGallery = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const gId = reqBody.id ? reqBody.id : "";
    if (!gId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.gallery.count({
      where: { id: gId },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    const desRes = await model.gallery.destroy({
      where: { id: gId },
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
