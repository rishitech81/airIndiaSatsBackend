import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * deleteService
 * @param req
 * @param res
 */
export const deleteService = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const serviceId = reqBody.id ? reqBody.id : "";
    if (!serviceId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkServiceId = await model.service.count({
      where: { id: serviceId },
    });
    if (checkServiceId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    const desRes = await model.service.destroy({
      where: { id: serviceId },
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
