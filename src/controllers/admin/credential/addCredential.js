import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

/**
 * addCredential
 * @param req
 * @param res
 */
export const addCredential = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid user id"));
    }
    // checking for credentialCategory existance
    const credentialCategory = await model.credentialCategory.findOne({
      where: { id: reqBody.category_id, status: "active" },
    });
    if (!credentialCategory) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Credential category is not valid"));
    }

    const totalRecord = await model.credential.max("list_order", {
      where: { credential_category_id: reqBody.category_id },
    });
    let listOrder = (totalRecord ?? 0) + 1;

    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    // add details
    const inputDetails = {
      uuid: uuidv4(),
      title: reqBody.title ?? null,
      credential_category_id: reqBody.category_id ?? null,
      file_path: fileLocation,
      list_order: listOrder,
      status: reqBody.status,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: loginUserId,
    };

    const insRes = await model.credential.create(inputDetails);

    if (insRes && insRes.id > 0) {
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
