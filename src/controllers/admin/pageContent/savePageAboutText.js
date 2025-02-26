import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * savePageAboutText
 * @param req
 * @param res
 */
export const savePageAboutText = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    const pageName = reqBody.page_name ? reqBody.page_name : "";
    if (pageName != "service" && pageName != "success_story") {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid Page"));
    }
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
      page_name: pageName,
      key_name: `${pageName}.about_text`,
    };
    if (setId) {
      condition.id = setId;
    }

    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
      where: condition,
    });

    if (!isExists && setId) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let oldImag = "";
    if (isExists) {
      const oldData = isExists.page_value ? JSON.parse(isExists.page_value) : "";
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
      page_value: JSON.stringify({
        heading_txt: reqBody.heading_txt ?? "",
        heading_txt_1: reqBody.heading_txt_1 ?? "",
        description: reqBody.description ?? "",
        file_path: fpath,
        count_data: {
          label_count: reqBody.count_data ?? "",
          label_name: reqBody.count_data_txt ?? "",
        },
        count_data_1: {
          label_count: reqBody.count_data_1_data ?? "",
          label_name: reqBody.count_data_1_txt ?? "",
        },
        count_data_2: {
          label_count: reqBody.count_data_2_data ?? "",
          label_name: reqBody.count_data_2_txt ?? "",
        },
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = `${pageName}.about_text`;
      reqDetails.page_name = pageName;
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
      const resInfo = await model.sitePage.create(reqDetails);
      if (resInfo && resInfo.id > 0) {
        res.ok({
          message: res.__("success"),
        });
      } else {
        if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
      const [resInfo] = await model.sitePage.update(reqDetails, {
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
    }
  } catch (error) {
    console.log(error);
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
