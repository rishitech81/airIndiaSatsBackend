import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * editCredential
 * @param req
 * @param res
 */
export const editCredential = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }
    // checking for credentialCategory existance
    const credentialCategory = await model.credentialCategory.findOne({
      where: { id: reqBody.category_id, status: "active" },
    });
    if (!credentialCategory) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Credential category is not valid"));
    }
    // check for id existance in table
    const isExists = await model.credential.findOne({
      attributes: ["id", "title", "created_by", "file_path"],
      where: {
        id: id,
      },
    });
    if (!isExists) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    let fpath = fileLocation ? fileLocation : isExists?.file_path;
    let requestDetails = {
      title: reqBody.title ?? null,
      credential_category_id: reqBody.category_id ?? null,
      file_path: fpath,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [upResp] = await model.credential.update(requestDetails, {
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
    console.log(error);
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
