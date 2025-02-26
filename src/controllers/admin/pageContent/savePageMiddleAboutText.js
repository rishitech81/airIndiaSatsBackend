import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * savePageMiddleAboutText
 * @param req
 * @param res
 */
export const savePageMiddleAboutText = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    const pageName = reqBody.page_name ? reqBody.page_name : "";
    if (pageName != "service" && pageName != "success_story") {
      throw StatusError.badRequest(res.__("Invalid Page"));
    }
    let condition = {
      page_name: pageName,
      key_name: `${pageName}.middle_content`,
    };
    if (setId) {
      condition.id = setId;
    }
    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
      where: condition,
    });
    if (!isExists && setId) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let reqDetails = {
      page_value: JSON.stringify({
        heading: reqBody.heading ?? "",
        description: reqBody.description ?? "",
        button_name: reqBody.button_name ?? "",
        details_link: reqBody.details_link ?? "",
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = `${pageName}.middle_content`;
      reqDetails.page_name = pageName;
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
