import model from "../../../models/index.js";
import { Sequelize, Op, col, fn } from "sequelize";
import { StatusError, envs } from "../../../config/index.js";

/**
 * newsEventDetails
 * @param req
 * @param res
 */
export const newsEventDetails = async (req, res, next) => {
  try {
    const reqBody = req.params;
    const uuid = reqBody.id ? reqBody.id : "";
    if (!uuid) throw StatusError.badRequest(res.__("Invalid news & events"));
    const checkRecordId = await model.news.count({
      where: { slug_name: uuid, status: "active" },
    });
    if (checkRecordId == 0) throw StatusError.badRequest(res.__("Invalid news & events"));

    let resultData = {};
    const condition = { slug_name: uuid, status: "active" };
    const attributes = [
      "uuid",
      "type",
      ["title", "news_title"],
      "slug_name",
      ["short_description", "news_short_description"],
      "website_link",
      ["published_at", "news_date"],
    ];

    const includeQuery = [
      {
        attributes: [
          [fn("REPLACE", col("newsImages.file_path"), `public/uploads/`, `public/`), "file_path"],
        ],
        model: model.newsImage,
        where: { status: "active" },
        required: false,
      },
    ];

    resultData = await model.news.findOne({
      attributes: attributes,
      include: includeQuery,
      where: condition,
    });

    if (resultData && resultData.dataValues && resultData.dataValues.newsImages) {
      resultData.dataValues.news_images = resultData.dataValues.newsImages;
      if (resultData.dataValues.newsImages) delete resultData.dataValues.newsImages;
    }

    res.ok(resultData ? resultData : {});
  } catch (error) {
    next(error);
  }
};
