import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * saveContactUsContactInfo
 * @param req
 * @param res
 */
export const saveContactUsContactInfo = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";

    let condition = {
      page_name: "contact_us",
      key_name: "contact_us.contact_info",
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
        title: reqBody.title ?? "",
        heading_txt: reqBody.heading_txt ?? "",
        sub_heading_txt: reqBody.sub_heading_txt ?? "",
        phone: reqBody.phone ?? "",
        mobile: reqBody.mobile ?? "",
        fax: reqBody.fax ?? "",
        email: reqBody.email ?? "",
        office_address: {
          main_office: {
            address: reqBody.main_office_address,
          },
          other: [
            {
              address: reqBody.main_office_address,
            },
          ],
          map_link: reqBody.map_link,
        },
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = "contact_us.contact_info";
      reqDetails.page_name = "contact_us";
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
