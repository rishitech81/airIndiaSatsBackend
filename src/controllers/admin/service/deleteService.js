import model from "../../../models/index.js";
import { Op } from "sequelize";
import { StatusError } from "../../../config/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";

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
      where: { status: { [Op.ne]: "deleted" }, id: serviceId },
    });
    if (checkServiceId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    const serviceDetails = {
      status: "deleted",
      deleted_at: await customDateTimeHelper.getCurrentDateTime(),
      deleted_by: req.userDetails.userId,
    };
    const [serviceInformation] = await model.service.update(serviceDetails, {
      where: { id: serviceId },
    });
    if (serviceInformation > 0) {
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
