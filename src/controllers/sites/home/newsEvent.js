import model from "../../../models/index.js";
import { envs, StatusError } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get news event and client tele for home page details
 * @param req
 * @param res
 * @param next
 */
export const newsEvent = async (req, res, next) => {
  try {
    let getSetting = await model.siteSetting.findOne({
      where: {
        key_name: "home.news_event",
        status: "active",
      },
      attributes: ["setting_value"],
    });
    let getNews = [];
    let getClient = [];
    let results = { title: "", description: "", news: [], client_tele: [] };
    if (getSetting && JSON.parse(getSetting.setting_value)) {
      const getSettingObj = JSON.parse(getSetting.setting_value);
      const newsSetIds = getSettingObj.news;
      const clientSetIds = getSettingObj.client_tele;
      results.title = getSettingObj.title;
      results.description = getSettingObj.description;
      if (newsSetIds && newsSetIds.length > 0) {
        getNews = await model.news.findAll({
          where: {
            status: "active",
            id: { [Op.in]: newsSetIds },
          },
          attributes: [
            "uuid",
            ["title", "news_title"],
            "slug_name",
            ["short_description", "news_short_description"],
            "website_link",
            ["published_at", "news_date"],
          ],
          include: [
            {
              attributes: [
                [
                  fn("REPLACE", col("newsImages.file_path"), `public/uploads/`, `public/`),
                  "file_path",
                ],
              ],
              model: model.newsImage,
              where: { status: "active" },
              required: false,
            },
          ],
          order: [["id", "desc"]],
          limit: 3,
        });
      }
      if (clientSetIds && clientSetIds.length > 0) {
        getClient = await model.client.findAll({
          where: {
            status: "active",
            id: { [Op.in]: clientSetIds },
          },
          attributes: [
            "uuid",
            "client_name",
            "company_name",
            "designation",
            "slug_name",
            "description",
            "client_feedback",
            [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
          ],
          //order: [["id", "desc"]],
          limit: 4,
        });
      }
    }
    if (getNews && getNews.length > 0) {
      getNews = getNews.map((record) => {
        record.dataValues.news_images =
          record.dataValues.newsImages.length > 0 ? record.dataValues.newsImages : [];
        delete record.dataValues.newsImages;
        return record;
      });
      results.news = getNews;
    }
    if (getClient && getClient.length > 0) {
      results.client_tele = getClient;
    }
    // if (results) {
    //   res.ok(results);
    // } else {
    //   throw StatusError.notFound(res.__("data not found"));
    // }
    res.ok(results);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
