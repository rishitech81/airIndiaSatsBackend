import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * saveMoreAboutCompanyInfo
 * @param req
 * @param res
 */
export const saveMoreAboutCompanyInfo = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";

    let condition = {
      page_name: "more_about_us",
      key_name: "more_about_us.company_info",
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
        title: reqBody.heading_txt ?? "",
        sub_txt_1: reqBody.sub_heading_txt ?? "",
        rating: reqBody.rating ?? "",
        trans_mode_data: {
          label_count: reqBody.trans_mode_data ?? "",
          label_name: reqBody.trans_mode_data_txt ?? "",
        },
        customer_data: {
          label_count: reqBody.customer_data ?? "",
          label_name: reqBody.customer_data_txt ?? "",
        },
        cer_merit_data: {
          label_count: reqBody.cer_merit_data ?? "",
          label_name: reqBody.cer_merit_data_txt ?? "",
        },
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = "more_about_us.company_info";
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
