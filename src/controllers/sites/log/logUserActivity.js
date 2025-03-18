import { logService } from "../../../services/index.js";
import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * logUserActivity
 * @param req
 * @param res
 */
export const logUserActivity = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const uuid = reqBody.uuid ? reqBody.uuid : "";
    const type = reqBody.type ? reqBody.type : "";
    const ip = reqBody.ip ? reqBody.ip : null;
    const userSessionId = reqBody.user_session_id ? reqBody.user_session_id : "";
    const userId = null;
    const language = req.accept_language;
    const userAgent = req.headers && req.headers["user-agent"] ? req.headers["user-agent"] : null;
    let itemId = null;
    let itemName = null;
    if (uuid && type == "news") {
      // Check people is exist
      let getData = await model.news.findOne({
        where: { uuid: uuid, status: "active" },
        include: {
          attributes: [
            [fn("REPLACE", col("newsImages.file_path"), `public/uploads/`, `public/`), "file_path"],
          ],
          model: model.newsImage,
          where: { status: "active" },
          required: false,
        },
      });
      if (!getData) throw StatusError.badRequest(res.__("Invalid news"));
      itemId = getData?.id ?? null;
      itemName = getData?.title ?? null;
    }
    if (getData && getData.dataValues && getData.dataValues.newsImages) {
      getData.dataValues.news_images = getData.dataValues.newsImages;
      if (getData.dataValues.newsImages) delete getData.dataValues.newsImages;
    }
    const logDetails = {
      event_type: "view",
      user_id: userId ? userId : null,
      user_session_id: userSessionId ? userSessionId : null,
      item_id: itemId,
      type: type,
    };
    logDetails.log_details = {
      ip: ip,
      user_id: userId,
      user_session_id: userSessionId,
      item_name: itemName,
      item_id: itemId,
      item_details: getData,
      site_language: language,
      agent_information: userAgent,
    };
    await logService.insertLogDetails(logDetails);

    res.ok({
      message: res.__("Log added successfully"),
    });
  } catch (error) {
    next(error);
  }
};
