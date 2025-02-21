import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";

/**
 * saveNewsEvent
 * @param req
 * @param res
 */
export const saveNewsEvent = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    let condition = {
      key_name: "home.news_event",
    };
    if (setId) {
      condition.id = setId;
    }

    // check for settings id existance in table
    const isExists = await model.siteSetting.findOne({
      where: condition,
    });
    if (reqBody.news) {
      const isExistsA = await model.news.count({
        where: { status: "active", id: { [Op.in]: reqBody.news } },
      });
      if (isExistsA != reqBody.news.length) {
        throw StatusError.badRequest(res.__("Invalid News"));
      }
    }

    if (reqBody.client_tele) {
      const isExistsB = await model.client.count({
        where: { status: "active", id: { [Op.in]: reqBody.client_tele } },
      });
      if (isExistsB != reqBody.client_tele.length) {
        throw StatusError.badRequest(res.__("Invalid Client tele"));
      }
    }

    if (!isExists && setId) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    // add details
    let reqDetails = {
      setting_value: JSON.stringify({
        title: reqBody.title ?? "",
        description: reqBody.description ?? "",
        news: reqBody.news ?? [],
        client_tele: reqBody.client_tele ?? [],
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = "home.page.news_event";
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
    }
    const [resInfo] = await model.siteSetting.update(reqDetails, {
      where: condition,
    });
    if (resInfo > 0) {
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
