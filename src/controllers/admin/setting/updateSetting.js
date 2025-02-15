import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, StatusSuccess } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * updateSetting
 * @param req
 * @param res
 */
export const updateSetting = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    let isFileDeleted = reqBody.is_fdel ? reqBody.is_fdel : "";
    isFileDeleted = isFileDeleted == "" ? "n" : isFileDeleted;
    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    const keyName = "site.";
    // check for settings id existance in table
    const isExistsRe = await model.siteSetting.findAll({
      where: {
        key_name: { [Op.like]: `%${keyName}%` },
      },
      attributes: ["key_name", "setting_value"],
    });
    let errRet = [];
    if (isExistsRe && isExistsRe.length > 0) {
      //const oldData = isExists.setting_value ? JSON.parse(isExists.setting_value) : "";
      for (const row of isExistsRe) {
        if (row) {
          let reqDetails = {
            updated_at: await customDateTimeHelper.getCurrentDateTime(),
            updated_by: loginUserId,
          };
          let oldImag = "";
          let pVa = "";
          if (row.key_name == "site.gps_coordinates") {
            pVa = JSON.stringify({
              latitude: reqBody.latitude ?? "",
              longitude: reqBody.longitude ?? "",
              embed_link: reqBody.embed_link ?? "",
            });
          } else if (
            row.key_name != "site.gps_coordinates" &&
            row.key_name != "site.logo" &&
            reqBody[row.key_name.replace("site.", "")]
          ) {
            pVa = reqBody[row.key_name.replace("site.", "")];
          } else if (row.key_name == "site.logo") {
            if (row.setting_value) {
              oldImag = row.setting_value;
            }
            // add details
            let fpath = fileLocation ? fileLocation : oldImag;
            if (isFileDeleted == "y") {
              fpath = "";
            }
            pVa = fpath;
          }
          reqDetails.setting_value = pVa;
          if (pVa) {
            console.log(pVa);
            const [resInfo] = await model.siteSetting.update(reqDetails, {
              where: { key_name: row.key_name },
            });
            if (resInfo > 0 && row.key_name == "site.logo") {
              if (((req.file && req.file.path) || isFileDeleted == "y") && oldImag)
                customFileHelper.customFileUnlink(fs, oldImag);
            }
            if (resInfo == 0) {
              errRet.push(row.key_name);
            }
          }
        }
      }
    } else {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    }
    res.ok({
      message: res.__("success"),
    });
  } catch (error) {
    console.log(error);
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
