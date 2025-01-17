import model from "../../../models/index.js";
import { Op } from "sequelize";
import { StatusError } from "../../../config/index.js";

/**
 * serviceDetails
 * @param req
 * @param res
 */
export const serviceDetails = async (req, res, next) => {
  try {
    const reqBody = req.params;
    const menuId = reqBody.id ? reqBody.id : "";
    if (!menuId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkServiceId = await model.service.count({
      where: { status: { [Op.ne]: "deleted" }, id: menuId },
    });
    if (checkServiceId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    let resultData = {};
    const condition = { status: { [Op.ne]: "deleted" }, id: menuId };
    const attributes = [
      "id",
      "name",
      "description",
      "caption",
      "icon",
      "cta_button_text",
      "cta_button_url",
      "order_no",
      "created_at",
    ];

    const includeQuery = [];

    resultData = await model.service.findOne({
      attributes: attributes,
      include: includeQuery,
      where: condition,
    });

    res.ok(resultData ? resultData : {});
  } catch (error) {
    next(error);
  }
};
