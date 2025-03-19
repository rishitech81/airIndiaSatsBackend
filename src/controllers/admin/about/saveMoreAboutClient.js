import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";

/**
 * saveMoreAboutClient
 * @param req
 * @param res
 */
export const saveMoreAboutClient = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    let condition = {
      page_name: "more_about_us",
      key_name: "more_about_us.clients",
    };
    if (setId) {
      condition.id = setId;
    }

    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
      where: condition,
    });
    if (reqBody.clients) {
      const isExistsA = await model.client.count({
        where: { status: "active", id: { [Op.in]: reqBody.clients } },
      });
      if (isExistsA != reqBody.clients.length) {
        throw StatusError.badRequest(res.__("Invalid Cleint"));
      }
    }

    if (!isExists && setId) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    // add details
    let reqDetails = {
      page_value:
        reqBody.clients && reqBody.clients.length > 0
          ? JSON.stringify(reqBody.clients)
          : JSON.stringify([]),
    };
    if (!isExists && !setId) {
      reqDetails.page_name = "more_about_us";
      reqDetails.key_name = "more_about_us.clients";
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
