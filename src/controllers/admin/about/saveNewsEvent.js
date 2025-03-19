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
      page_name: "about_us",
      key_name: "about_us.news_event",
    };
    if (setId) {
      condition.id = setId;
    }

    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
      where: condition,
    });
    if (reqBody.news_event) {
      const isExistsA = await model.news.count({
        where: { status: "active", id: { [Op.in]: reqBody.news_event } },
      });
      if (isExistsA != reqBody.news_event.length) {
        throw StatusError.badRequest(res.__("Invalid Blogs"));
      }
    }

    if (!isExists && setId) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    // add details
    let reqDetails = {
      page_value:
        reqBody.news_event && reqBody.news_event.length > 0
          ? JSON.stringify(reqBody.news_event)
          : JSON.stringify([]),
    };
    if (!isExists && !setId) {
      reqDetails.page_name = "about_us";
      reqDetails.key_name = "about_us.news_event";
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
      const resInfo = await model.sitePage.create(reqDetails);
      if (resInfo && resInfo.id > 0) {
        res.ok({
          message: res.__("success"),
        });
      } else {
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
      const [resInfo] = await model.sitePage.update(reqDetails, {
        where: condition,
      });
      if (resInfo > 0) {
        res.ok({
          message: res.__("success"),
        });
      } else {
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
