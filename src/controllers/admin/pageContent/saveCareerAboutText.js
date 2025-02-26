import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * saveCareerAboutText
 * @param req
 * @param res
 */
export const saveCareerAboutText = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";

    let condition = {
      page_name: "career",
      key_name: "career.about_text",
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
        heading_txt: reqBody.heading_txt ?? "",
        sub_heading_txt: reqBody.sub_heading_txt ?? "",
        role: {
          count: reqBody.role_data ?? "",
          text_name: reqBody.role_data_txt ?? "",
        },
        location: {
          count: reqBody.location_data ?? "",
          text_name: reqBody.location_data_txt ?? "",
        },
        txt_heading_1: reqBody.txt_heading_1 ?? "",
        text_1: reqBody.text_1 ?? "",
        hr_email: reqBody.hr_email ?? "",
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = "career.about_text";
      reqDetails.page_name = "career";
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
