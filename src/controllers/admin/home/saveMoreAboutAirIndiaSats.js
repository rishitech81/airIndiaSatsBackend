import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * saveMoreAboutAirIndiaSats
 * @param req
 * @param res
 */
export const saveMoreAboutAirIndiaSats = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setnId = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    let images = [];

    let condition = {
      key_name: "home.aboutAirIndiaSatsGallery",
    };
    if (setnId) {
      condition.id = setnId;
      // if(req.file.path)
      //   customFileHelper.customFileUnlink(fs,req.file.path);
      // throw StatusError.badRequest(res.__("Invalid id"));
    }

    // check for settings id existance in table
    const isExists = await model.siteSetting.findOne({
      where: condition,
    });

    if (!isExists && setnId) {
      if (req.files) {
        req.files.map((eachFile) => {
          if (eachFile.file && eachFile.file.path)
            customFileHelper.customFileUnlink(fs, eachFile.file.path);
        });
      }
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let oldImag = "";
    let inx = 1;
    let oldDataRes = [];
    if (isExists) {
      const oldData = isExists.setting_value ? JSON.parse(isExists.setting_value) : {};
      if (
        oldData &&
        oldData.images &&
        oldData.images.length > 0 &&
        oldData.images[oldData.images.length - 1].id
      ) {
        inx = oldData.images[oldData.images.length - 1].id + 1;
      }
      oldDataRes = oldData.images ?? [];
      // oldData.map((rec)=>{

      // });
      // if(oldData[0].file_path){
      //   oldImag = oldData[0].file_path??"";
      // }
    }
    if (req.files) {
      images = req.files.map((eachFile, i) => {
        const fileDetails = eachFile;
        fileName = fileDetails.filename ? fileDetails.filename : "";
        fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
        return { id: inx + i, file_path: fileLocation };
      });
    }
    if (images && images.length > 0) {
      oldDataRes = oldDataRes.concat(images);
      // oldDataRes.push({
      //   id: inx,
      //   file_path: fileLocation ? fileLocation : "",
      // });
    }
    // add details
    let reqDetails = {
      setting_value: JSON.stringify({
        title: reqBody.title ?? "",
        description: reqBody.description ?? "",
        detail_link: reqBody.detail_link ?? "",
        images: oldDataRes,
      }),
    };
    if (!isExists && !setnId) {
      reqDetails.key_name = "home.aboutAirIndiaSatsGallery";
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
      const resInfo = await model.siteSetting.create(reqDetails);
      if (resInfo && resInfo.id > 0) {
        res.ok({
          message: res.__("success"),
        });
      } else {
        if (req.files) {
          req.files.map((eachFile) => {
            if (eachFile.file && eachFile.file.path)
              customFileHelper.customFileUnlink(fs, eachFile.file.path);
          });
        }
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
      const [resInfo] = await model.siteSetting.update(reqDetails, {
        where: condition,
      });
      if (resInfo > 0) {
        res.ok({
          message: res.__("success"),
        });
      } else {
        if (req.files) {
          req.files.map((eachFile) => {
            if (eachFile.file && eachFile.file.path)
              customFileHelper.customFileUnlink(fs, eachFile.file.path);
          });
        }
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    }
  } catch (error) {
    console.log(error);
    if (req.files) {
      req.files.map((eachFile) => {
        if (eachFile.file && eachFile.file.path)
          customFileHelper.customFileUnlink(fs, eachFile.file.path);
      });
    }
    next(error);
  }
};
