import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";

/**
 * savePartner
 * @param req
 * @param res
 */
export const savePartner = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    let condition = {
      page_name: "about_us",
      key_name: "about_us.partner_text",
    };
    if (setId) {
      condition.id = setId;
    }

    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
      where: condition,
    });
    if (reqBody.parters) {
      const isExistsA = await model.client.count({
        where: { status: "active", id: { [Op.in]: reqBody.parters } },
      });
      if (isExistsA != reqBody.parters.length) {
        throw StatusError.badRequest(res.__("Invalid Blogs"));
      }
    }

    if (!isExists && setId) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    // add details
    let reqDetails = {
      page_value: JSON.stringify({
        display_text: reqBody.display_text ?? "",
        partner_list: reqBody.parters && reqBody.parters.length > 0 ? reqBody.parters : [],
      }),
    };
    if (!isExists && !setId) {
      reqDetails.page_name = "about_us";
      reqDetails.key_name = "about_us.partner_text";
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
