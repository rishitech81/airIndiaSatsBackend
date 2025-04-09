import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";
import { generalHelper } from "../../../helpers/index.js";

/**
 *get services for service list page details
 * @param req
 * @param res
 * @param next
 */
export const serviceList = async (req, res, next) => {
  try {
    let service = await model.service.findAll({
      where: {
        status: "active",
      },
      attributes: [
        //"id",
        "uuid",
        ["name", "service_name"],
        "slug_name",
        ["caption_text", "short_description"],
        "description",
        [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
      ],
    });

    if (service && service.length > 0) {
      service = service.map((item) => {
        item.dataValues.description = !item.dataValues.description
          ? ""
          : generalHelper.stripHtmlAndLimit(item.dataValues.description);
        return item;
      });
      res.ok({ results: service });
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
