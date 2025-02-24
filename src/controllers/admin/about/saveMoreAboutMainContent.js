import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * saveMoreAboutMainContent
 * @param req
 * @param res
 */
export const saveMoreAboutMainContent = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";

    let condition = {
      page_name: "more_about_us",
      key_name: "more_about_us.main_content",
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
      setting_value: JSON.stringify({
        heading: reqBody.heading_txt ?? "",
        sub_heading_txt: reqBody.sub_heading_txt ?? "",
        list_content: {
          title: reqBody.content_title ?? "",
          text_1: reqBody.content_text_1 ?? "",
          text_2: reqBody.content_text_2 ?? "",
          title_1: reqBody.content_title_1 ?? "",
          countable_value: reqBody.content_countable_value ?? "",
          description: reqBody.content_description ?? "",
        },
        list_content_1: {
          title: reqBody.content_1_title ?? "",
          text_1: reqBody.content_1_text_1 ?? "",
          text_2: reqBody.content_1_text_2 ?? "",
          title_1: reqBody.content_1_title_1 ?? "",
          countable_value: reqBody.content_1_countable_value ?? "",
          description: reqBody.content_1_description ?? "",
        },
        list_content_2: {
          title: reqBody.content_2_title ?? "",
          text_1: reqBody.content_2_text_1 ?? "",
          text_2: reqBody.content_2_text_2 ?? "",
          title_1: reqBody.content_2_title_1 ?? "",
          countable_value: reqBody.content_2_countable_value ?? "",
          description: reqBody.content_2_description ?? "",
        },
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = "more_about_us.main_content";
      reqDetails.page_name = "more_about_us";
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
