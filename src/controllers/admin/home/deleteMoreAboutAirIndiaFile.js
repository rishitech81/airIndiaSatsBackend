import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * deleteMoreAboutAirIndiaFile
 * @param req
 * @param res
 */
export const deleteMoreAboutAirIndiaFile = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    const setnId = reqBody.setting_id ? reqBody.setting_id : "";

    let condition = {
      key_name: "home.aboutAirIndiaSatsGallery",
      id: setnId,
    };

    // check for settings id existance in table
    const isExists = await model.siteSetting.findOne({
      where: condition,
    });

    if (!isExists) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let oldData = isExists.setting_value ? JSON.parse(isExists.setting_value) : {};
    const oldIdDataChk =
      oldData && oldData.images && oldData.images.length > 0
        ? oldData.images.filter((rec) => {
            if (rec.id == setId) {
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
      oldData && oldData.images && oldData.images.length > 0
        ? oldData.images.filter((rec) => {
            if (rec.id == setId) {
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
        title: oldData && oldData.title ? oldData.title : "",
        description: oldData && oldData.description ? oldData.description : "",
        detail_link: oldData && oldData.detail_link ? oldData.detail_link : "",
        images: oldDataResImgs,
      }),
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [resInfo] = await model.siteSetting.update(reqDetails, {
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
