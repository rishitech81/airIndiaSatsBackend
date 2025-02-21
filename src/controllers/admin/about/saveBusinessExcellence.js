import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * saveBusinessExcellence
 * @param req
 * @param res
 */
export const saveBusinessExcellence = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";

    let isFileDeleted = reqBody.is_fdel ? reqBody.is_fdel : "";
    isFileDeleted = isFileDeleted == "" ? "n" : isFileDeleted;

    let isCerFileDeleted = reqBody.is_fdel_1 ? reqBody.is_fdel_1 : "";
    isCerFileDeleted = isCerFileDeleted == "" ? "n" : isCerFileDeleted;

    let fileLocation = "";
    let fileName = "";
    if (req.files && req.files.file && req.files.file.length > 0) {
      const fileDetails = req.files.file[0];
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }
    let fileLocationC = "";
    let fileNameC = "";
    if (req.files && req.files.file_1 && req.files.file_1.length > 0) {
      const fileDetailsC = req.files.file_1[0];
      fileNameC = fileDetailsC.filename ? fileDetailsC.filename : "";
      fileLocationC = fileDetailsC.destination ? fileDetailsC.destination + "/" + fileNameC : "";
    }

    let condition = {
      page_name: "about_us",
      key_name: "about_us.main_content",
    };
    if (setId) {
      condition.id = setId;
    }

    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
      where: condition,
    });

    if (!isExists && setId) {
      if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let oldImag = "";
    let oldImagC = "";
    if (isExists) {
      const oldData = isExists.page_value ? JSON.parse(isExists.page_value) : [];
      if (oldData.file_path) {
        oldImag = oldData.file_path ?? "";
      }
      if (oldData.file_path_1) {
        oldImagC = oldData.file_path_1 ?? "";
      }
    }
    // add details
    let fpath = fileLocation ? fileLocation : oldImag;
    if (isFileDeleted == "y") {
      fpath = "";
    }

    let fpathc = fileLocationC ? fileLocationC : oldImagC;
    if (isCerFileDeleted == "y") {
      fpathc = "";
    }

    let reqDetails = {
      setting_value: JSON.stringify({
        heading: reqBody.heading ?? "",
        content: reqBody.content ?? "",
        list_of_content: [
          {
            title: reqBody.list_title ?? "",
            description: reqBody.list_description ?? "",
          },
          {
            title: reqBody.list_title_1 ?? "",
            description: reqBody.list_description_1 ?? "",
          },
          {
            title: reqBody.list_title_2 ?? "",
            description: reqBody.list_description_2 ?? "",
          },
        ],
        file_path: fpath,
        file_path_1: fpathc,
        subject: reqBody.subject ?? "",
        description: reqBody.description ?? "",
      }),
    };
    if (!isExists && !setId) {
      reqDetails.page_name = "about_us";
      reqDetails.key_name = "about_us.main_content";
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
      const resInfo = await model.sitePage.create(reqDetails);
      if (resInfo && resInfo.id > 0) {
        res.ok({
          message: res.__("success"),
        });
      } else {
        if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
          customFileHelper.customFileUnlink(fs, req.files.file[0].path);
        if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
          customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
      const [resInfo] = await model.sitePage.update(reqDetails, {
        where: condition,
      });
      if (resInfo > 0) {
        if (
          ((req.files && req.files.file && req.files.file[0] && req.files.file[0].path) ||
            isFileDeleted == "y") &&
          oldImag
        )
          customFileHelper.customFileUnlink(fs, oldImag);
        if (
          ((req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path) ||
            isCerFileDeleted == "y") &&
          oldImagC
        )
          customFileHelper.customFileUnlink(fs, oldImagC);
        res.ok({
          message: res.__("success"),
        });
      } else {
        if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
          customFileHelper.customFileUnlink(fs, req.files.file[0].path);
        if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
          customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    }
  } catch (error) {
    console.log(error);
    if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file[0].path);
    if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
    next(error);
  }
};
