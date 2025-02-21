import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * saveMoreAboutAnctpl
 * @param req
 * @param res
 */
export const saveMoreAboutAnctpl = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    let isFileDeleted = reqBody.is_fdel ? reqBody.is_fdel : "";
    isFileDeleted = isFileDeleted == "" ? "n" : isFileDeleted;
    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    let condition = {
      key_name: "home.page.transport_solutions",
    };
    if (setId) {
      condition.id = setId;
      // if(req.file.path)
      //   customFileHelper.customFileUnlink(fs,req.file.path);
      // throw StatusError.badRequest(res.__("Invalid id"));
    }

    // check for settings id existance in table
    const isExists = await model.siteSetting.findOne({
      where: condition,
    });

    if (!isExists && setId) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let oldImag = "";
    if (isExists) {
      const oldData = isExists.setting_value ? JSON.parse(isExists.setting_value) : "";
      if (oldData.file_path) {
        oldImag = oldData.file_path ?? "";
      }
    }
    // add details
    let fpath = fileLocation ? fileLocation : oldImag;
    if (isFileDeleted == "y") {
      fpath = "";
    }
    let reqDetails = {
      setting_value: JSON.stringify({
        heading_text_1: reqBody.sec3_main_heading ?? "",
        heading_text_2: reqBody.sec3_sub_heading ?? "",
        file_path: fpath,
        list: [
          {
            name: reqBody.sec3_title1 ?? "",
            short_description: reqBody.sec3_des1 ?? "",
            description: reqBody.sec3_des1 ?? "",
            detail_link: reqBody.sec3_link1 ?? "",
          },
          {
            name: reqBody.sec3_title2 ?? "",
            short_description: reqBody.sec3_des2 ?? "",
            description: reqBody.sec3_des2 ?? "",
            detail_link: reqBody.sec3_link2 ?? "",
          },
          {
            name: reqBody.sec3_title3 ?? "",
            short_description: reqBody.sec3_des3 ?? "",
            description: reqBody.sec3_des3 ?? "",
            detail_link: reqBody.sec3_link3 ?? "",
          },
        ],
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = "home.page.transport_solutions";
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
    }
    const [resInfo] = await model.siteSetting.update(reqDetails, {
      where: condition,
    });
    if (resInfo > 0) {
      if (((req.file && req.file.path) || isFileDeleted == "y") && oldImag)
        customFileHelper.customFileUnlink(fs, oldImag);
      res.ok({
        message: res.__("success"),
      });
    } else {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
