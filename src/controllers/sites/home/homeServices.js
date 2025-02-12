import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get services for home page details
 * @param req
 * @param res
 * @param next
 */
export const homeServices = async (req, res, next) => {
  try {
    const getSetService = await model.siteSetting.findOne({
      where: {
        key_name: "home.popular_services",
        status: "active",
      },
      attributes: ["setting_value"],
    });
    let service = [];
    if (getSetService && JSON.parse(getSetService.setting_value).length > 0) {
      service = await model.service.findAll({
        where: {
          status: "active",
          id: { [Op.in]: JSON.parse(getSetService.setting_value) },
        },
        attributes: [
          "uuid",
          ["name", "service_name"],
          ["caption_text", "short_description"],
          "description",
          [
            fn("REPLACE", col("file_path"), `public/uploads/`, `${envs.apiBaseUrl}api/v1/public/`),
            "file_path",
          ],
        ],
      });
    }

    if (service && service.length > 0) {
      res.ok({ results: service });
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
