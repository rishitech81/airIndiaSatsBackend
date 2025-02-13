import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * saveCareer
 * @param req
 * @param res
 */
export const saveCareer = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";

    let isFileDeleted = reqBody.is_fdel ? reqBody.is_fdel : "";
    isFileDeleted = isFileDeleted == "" ? "n" : isFileDeleted;

    let isCerFileDeleted = reqBody.is_fdel_cer ? reqBody.is_fdel_cer : "";
    isCerFileDeleted = isCerFileDeleted == "" ? "n" : isCerFileDeleted;

    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }
    let fileLocationC = "";
    let fileNameC = "";
    if (req.file_certificates) {
      const fileDetailsC = req.file_certificates;
      fileNameC = fileDetailsC.filename ? fileDetailsC.filename : "";
      fileLocationC = fileDetailsC.destination ? fileDetailsC.destination + "/" + fileNameC : "";
    }

    let condition = {
      key_name: "home.page.career",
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
      if (req.file_certificates && req.file_certificates.path)
        customFileHelper.customFileUnlink(fs, req.file_certificates.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let oldImag = "";
    let oldImagC = "";
    if (isExists) {
      const oldData = isExists.setting_value ? JSON.parse(isExists.setting_value) : [];
      if (oldData.file_path) {
        oldImag = oldData.file_path ?? "";
      }
      if (
        oldData.certifcates &&
        oldData.certifcates.lenght > 0 &&
        oldData.certifcates[0].file_path
      ) {
        oldImagC = oldData.certifcates[0].file_path ?? "";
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
        title: reqBody.title ?? "",
        description: reqBody.description ?? "",
        file_path: fpath,
        certifcates: [{ file_path: fpathc }],
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = "home.page.career";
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
      if (
        ((req.file_certificates && req.file_certificates.path) || isCerFileDeleted == "y") &&
        oldImagC
      )
        customFileHelper.customFileUnlink(fs, oldImagC);
      res.ok({
        message: res.__("success"),
      });
    } else {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      if (req.file_certificates && req.file_certificates.path)
        customFileHelper.customFileUnlink(fs, req.file_certificates.path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    if (req.file) customFileHelper.customFileUnlink(fs, req.file.path);
    if (req.file_certificates) customFileHelper.customFileUnlink(fs, req.file_certificates.path);
    next(error);
  }
};
