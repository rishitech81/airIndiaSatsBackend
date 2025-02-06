import model from "../../../models/index.js";
import { Op, col, fn } from "sequelize";
import { StatusError, envs } from "../../../config/index.js";

/**
 * serviceDetails
 * @param req
 * @param res
 */
export const serviceDetails = async (req, res, next) => {
  try {
    const reqBody = req.params;
    const id = reqBody.id ? reqBody.id : "";
    if (!id) throw StatusError.badRequest(res.__("Invalid id"));

    const checkServiceId = await model.service.count({
      where: { id: id },
    });
    if (checkServiceId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    let resultData = {};
    const condition = { id: id };
    const attributes = [
      "id",
      "uuid",
      "name",
      "description",
      "caption_text",
      [
        fn(
          "REPLACE",
          col("file_path"),
          `public/uploads/`,
          `${envs.apiBaseUrl}api/v1/public/`,
        ),
        "file_path",
      ],
      "status",
      "list_order",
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
