import model from "../../../models/index.js";
import { envs, StatusError } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get news event list
 * @param req
 * @param res
 * @param next
 */
export const newsEventList = async (req, res, next) => {
  try {
    let getNews = await model.news.findAll({
      where: {
        status: "active",
      },
      attributes: [
        "uuid",
        "type",
        ["title", "news_title"],
        "slug_name",
        ["short_description", "news_short_description"],
        "website_link",
        ["published_at", "news_date"],
      ],
      include: [
        {
          attributes: [
            [fn("REPLACE", col("newsImages.file_path"), `public/uploads/`, `public/`), "file_path"],
          ],
          model: model.newsImage,
          where: { status: "active" },
          required: false,
        },
      ],
      order: [
        ["published_at", "desc"],
        ["id", "desc"],
      ],
    });

    if (getNews && getNews.length > 0) {
      getNews = getNews.map((record) => {
        record.dataValues.news_images =
          record.dataValues.newsImages.length > 0 ? record.dataValues.newsImages : [];
        delete record.dataValues.newsImages;
        return record;
      });
    }
    if (getNews && getNews.length > 0) {
      res.ok({ results: getNews });
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
