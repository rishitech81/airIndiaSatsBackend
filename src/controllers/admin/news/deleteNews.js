import model from "../../../models/index.js";
import { Op } from "sequelize";
import { StatusError } from "../../../config/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";

/**
 * deleteNews
 * @param req
 * @param res
 */
export const deleteNews = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const newsId = reqBody.id ? reqBody.id : "";
    if (!newsId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkNewsId = await model.news.count({
      where: { id: newsId },
    });
    if (checkNewsId == 0) throw StatusError.badRequest(res.__("Invalid id"));
    const loginUserId = req.userDetails.userId;

    const newsInformation = await model.news.destroy({
      where: { id: newsId },
    });
    
    if (newsInformation > 0) {
      await model.newsImage.destroy({
        where: { news_id: newsId },
      });
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    next(error);
  }
};
