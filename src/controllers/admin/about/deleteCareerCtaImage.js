import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * deleteCareerCtaImage
 * @param req
 * @param res
 */
export const deleteCareerCtaImage = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    const setnId = reqBody.setting_id ? reqBody.setting_id : "";

    let condition = {
      page_name: "about_us",
      key_name: "about_us.career_cta",
      id: setnId,
    };

    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
      where: condition,
    });

    if (!isExists) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let oldData = isExists.page_value ? JSON.parse(isExists.page_value) : {};
    const oldIdDataChk =
      oldData && oldData.files && oldData.files.length > 0
        ? oldData.files.filter((rec) => {
            if (rec.image_id == setId) {
              return true;
            } else {
              return false;
            }
          })
        : [];

    if (oldIdDataChk && oldIdDataChk.length == 0) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let oldImags = [];
    const oldDataResImgs =
      oldData && oldData.files && oldData.files.length > 0
        ? oldData.files.filter((rec) => {
            if (rec.image_id == setId) {
              if (rec.file_path) {
                oldImags.push({ path: rec.file_path });
              }
              return false;
            } else {
              return true;
            }
          })
        : [];

    // add details
    let reqDetails = {
      setting_value: JSON.stringify({
        heading: oldData && oldData.heading ? oldData.heading : "",
        content: oldData && oldData.content ? oldData.content : "",
        botton_txt: oldData && oldData.botton_txt ? oldData.botton_txt : "",
        detail_link: oldData && oldData.detail_link ? oldData.detail_link : "",
        files: oldDataResImgs,
      }),
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [resInfo] = await model.sitePage.update(reqDetails, {
      where: condition,
    });

    if (resInfo > 0) {
      if (oldImags && oldImags.length > 0) {
        oldImags.map((eachFile) => {
          if (eachFile.path) customFileHelper.customFileUnlink(fs, eachFile.path);
        });
      }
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
