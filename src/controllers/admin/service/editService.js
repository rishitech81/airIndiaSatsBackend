import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * editService
 * @param req
 * @param res
 */
export const editService = async (req, res, next) => {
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
    // check for service id existance in table
    const isExistsService = await model.service.findOne({
      attributes: ["id", "name", "created_by", "file_path"],
      where: {
        id: id,
      },
    });
    if (!isExistsService) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let serviceDetails = {
      name: reqBody.name ?? null,
      description: reqBody.description ?? null,
      caption_text: reqBody.caption_text ?? null,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    if (req.file && req.file.path && fileLocation) {
      serviceDetails.file_path = fileLocation;
    }

    const [upResp] = await model.service.update(serviceDetails, {
      where: { id: id },
    });

    if (upResp > 0) {
      if (req.file && req.file.path && isExistsService.file_path) {
        customFileHelper.customFileUnlink(fs, isExistsService.file_path);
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
