import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * contactPurposeDetails
 * @param req
 * @param res
 */
export const contactPurposeDetails = async (req, res, next) => {
  try {
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));
    const reqBody = req.params;
    const id = reqBody.id ? reqBody.id : "";
    if (!id) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.contactPurpose.count({
      where: { id: id },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    let resultData = {};
    const condition = { id: id };
    const attributes = [
      "id",
      "uuid",
      "name",
      "slug_name",
      "list_order",
      "status",
      "created_by",
      "created_at",
      "updated_by",
      "updated_at",
    ];

    const includeQuery = [];

    resultData = await model.contactPurpose.findOne({
      attributes: attributes,
      include: includeQuery,
      where: condition,
    });

    res.ok(resultData ? resultData : {});
  } catch (error) {
    next(error);
  }
};
