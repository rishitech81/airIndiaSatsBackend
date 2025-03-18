import model from "../../../models/index.js";
import { envs, StatusError } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get awards for home page details
 * @param req
 * @param res
 * @param next
 */
export const homeAwards = async (req, res, next) => {
  try {
    const getSetAwards = await model.siteSetting.findOne({
      where: {
        key_name: "home.award",
        status: "active",
      },
      attributes: ["setting_value"],
    });
    let getAwards = [];
    if (getSetAwards && JSON.parse(getSetAwards.setting_value).length > 0) {
      getAwards = await model.award.findAll({
        where: {
          status: "active",
          id: { [Op.in]: JSON.parse(getSetAwards.setting_value) },
        },
        attributes: ["uuid", "award_title", "slug_name", "award_description"],
        include: [
          {
            attributes: [
              [
                fn("REPLACE", col("awardImages.file_path"), `public/uploads/`, `public/`),
                "file_path",
              ],
            ],
            model: model.awardImage,
            where: { status: "active" },
            required: false,
          },
        ],
        order: [["id", "desc"]],
        limit: 3,
      });
    }
    // if (getAwards && getAwards.length > 0) {
    //   getAwards = getAwards.map((record) => {
    //     record.dataValues.award_images =
    //       record.dataValues.awardImages.length > 0 ? record.dataValues.awardImages : [];
    //     delete record.dataValues.awardImages;
    //     return record;
    //   });
    //   res.ok({ results: getAwards });
    // } else {
    //   throw StatusError.notFound(res.__("data not found"));
    // }
    if (getAwards && getAwards.length > 0) {
      getAwards = getAwards.map((record) => {
        record.dataValues.award_images =
          record.dataValues.awardImages.length > 0 ? record.dataValues.awardImages : [];
        delete record.dataValues.awardImages;
        return record;
      });
    }
    res.ok({ results: getAwards });
  } catch (error) {
    next(error);
  }
};
