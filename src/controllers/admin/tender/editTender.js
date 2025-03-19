import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * editTender
 * @param req
 * @param res
 */
export const editTender = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : "";
    let isFileDeleted = reqBody.is_fdel ? reqBody.is_fdel : "";
    isFileDeleted = isFileDeleted == "" ? "n" : isFileDeleted;

    let isFileCoDeleted = reqBody.is_fco_del ? reqBody.is_fco_del : "";
    isFileCoDeleted = isFileCoDeleted == "" ? "n" : isFileCoDeleted;

    let fileLocation = "";
    let fileName = "";
    if (req.files && req.files.file && req.files.file[0]) {
      const fileDetails = req.files.file[0];
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    let fileLocationCo = "";
    let fileNameCo = "";
    if (req.files && req.files.file_co && req.files.file_co[0]) {
      const fileDetails = req.files.file_co[0];
      fileNameCo = fileDetails.filename ? fileDetails.filename : "";
      fileLocationCo = fileDetails.destination ? fileDetails.destination + "/" + fileNameCo : "";
    }
    // check for id existance in table
    const isExists = await model.tender.findOne({
      attributes: ["id", "name", "created_by", "attachment", "corrigendum_attachment"],
      where: {
        id: id,
      },
    });
    if (!isExists) {
      if (req.files && req.files.file && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_co && req.files.file_co[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_co[0].path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let fpath = fileLocation ? fileLocation : isExists?.attachment;
    if (isFileDeleted == "y") {
      fpath = "";
    }
    let fCoPath = fileLocationCo ? fileLocationCo : isExists?.corrigendum_attachment;
    if (isFileCoDeleted == "y") {
      fCoPath = "";
    }

    let requestDetails = {
      tender_category_id: reqBody.tender_category_id ?? null,
      name: reqBody.tender_name ?? null,
      tender_no: reqBody.tender_no ?? null,
      description: reqBody.description ?? null,
      start_at: reqBody.start_at
        ? await customDateTimeHelper.changeDateFormat(reqBody.start_at, "YYYY-MM-DD")
        : null,
      end_at: reqBody.end_at
        ? await customDateTimeHelper.changeDateFormat(reqBody.end_at, "YYYY-MM-DD")
        : null,
      attachment: fpath,
      corrigendum_tender: reqBody.corrigendum_tender ?? "no",
      corrigendum_start_at:
        !reqBody.corrigendum_start_at || reqBody.corrigendum_start_at == "null"
          ? null
          : await customDateTimeHelper.changeDateFormat(reqBody.corrigendum_start_at, "YYYY-MM-DD"),
      corrigendum_end_at:
        !reqBody.corrigendum_end_at || reqBody.corrigendum_end_at == "null"
          ? null
          : await customDateTimeHelper.changeDateFormat(reqBody.corrigendum_end_at, "YYYY-MM-DD"),
      corrigendum_attachment: fCoPath,
      tender_status: reqBody.tender_status,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [upResp] = await model.tender.update(requestDetails, {
      where: { id: id },
    });

    if (upResp > 0) {
      if (req.files && req.files.file && req.files.file[0].path && isExists.attachment) {
        customFileHelper.customFileUnlink(fs, isExists.attachment);
      }
      if (
        req.files &&
        req.files.file_co &&
        req.files.file_co[0].path &&
        isExists.corrigendum_attachment
      ) {
        customFileHelper.customFileUnlink(fs, isExists.corrigendum_attachment);
      }
      res.ok({
        message: res.__("success"),
      });
    } else {
      if (req.files && req.files.file && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_co && req.files.file_co[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_co[0].path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    if (req.files && req.files.file && req.files.file[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file[0].path);
    if (req.files && req.files.file_co && req.files.file_co[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file_co[0].path);
    next(error);
  }
};
