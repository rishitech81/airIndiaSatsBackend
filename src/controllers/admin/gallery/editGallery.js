import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * editGallery
 * @param req
 * @param res
 */
export const editGallery = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    let fileNameOrg = "";
    let fileType = "image";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileNameOrg = fileDetails.originalname ? fileDetails.originalname : "";
      if (fileDetails.mimetype && fileDetails.mimetype.startsWith("image/")) {
        fileType = "image";
      } else if (fileDetails.mimetype && fileDetails.mimetype.startsWith("video/")) {
        fileType = "video";
      }
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }
    // check for id existance in table
    const isExists = await model.gallery.findOne({
      attributes: ["id", "title", "file_name", "file_type", "created_by", "file_path"],
      where: {
        id: id,
      },
    });
    if (!isExists) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let fpath = fileLocation ? fileLocation : isExists?.file_path;
    let fname = fileLocation ? fileNameOrg : isExists?.file_name;
    let ftype = fileLocation ? fileType : isExists?.file_type;
    let reqDetails = {
      file_name: fname ?? null,
      title: reqBody.title ?? null,
      file_type: ftype,
      file_path: fpath,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [upResp] = await model.gallery.update(reqDetails, {
      where: { id: id },
    });

    if (upResp > 0) {
      if (req.file && req.file.path && isExists.file_path) {
        customFileHelper.customFileUnlink(fs, isExists.file_path);
      }
      res.ok({
        message: res.__("success"),
      });
    } else {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
