import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";
import { generalHelper } from "../../../helpers/index.js";

/**
 *get  award list page
 * @param req
 * @param res
 * @param next
 */
export const awardList = async (req, res, next) => {
  try {
    let awards = await model.award.findAll({
      where: {
        status: "active",
      },
      attributes: ["uuid", "award_title", "slug_name", "award_description", "website_link"],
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
    });

    if (awards && awards.length > 0) {
      awards = awards.map((record) => {
        record.dataValues.award_description = !record.dataValues.award_description
          ? ""
          : generalHelper.stripHtmlAndLimit(record.dataValues.award_description);
        record.dataValues.award_images =
          record.dataValues.awardImages.length > 0 ? record.dataValues.awardImages : [];
        delete record.dataValues.awardImages;
        return record;
      });
      res.ok({ results: awards });
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
