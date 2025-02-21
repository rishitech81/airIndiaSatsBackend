import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * saveCareerCta
 * @param req
 * @param res
 */
export const saveCareerCta = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setnId = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    let images = [];

    let condition = {
      page_name: "about_us",
      key_name: "about_us.career_cta",
    };
    if (setnId) {
      condition.id = setnId;
    }

    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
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
    let inx = 1;
    let oldDataRes = [];
    if (isExists) {
      const oldData = isExists.page_value ? JSON.parse(isExists.page_value) : {};
      if (
        oldData &&
        oldData.files &&
        oldData.files.length > 0 &&
        oldData.files[oldData.files.length - 1].image_id
      ) {
        inx = oldData.files[oldData.files.length - 1].image_id + 1;
      }
      oldDataRes = oldData.files ?? [];
    }
    if (req.files) {
      images = req.files.map((eachFile, i) => {
        const fileDetails = eachFile;
        fileName = fileDetails.filename ? fileDetails.filename : "";
        fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
        return { image_id: inx + i, file_path: fileLocation };
      });
    }
    if (images && images.length > 0) {
      oldDataRes = oldDataRes.concat(images);
    }
    // add details
    let reqDetails = {
      setting_value: JSON.stringify({
        heading: reqBody.heading ?? "",
        content: reqBody.content ?? "",
        botton_txt: reqBody.botton_txt ?? "",
        detail_link: reqBody.detail_link ?? "",
        files: oldDataRes,
      }),
    };
    if (!isExists && !setnId) {
      reqDetails.page_name = "about_us";
      reqDetails.key_name = "about_us.career_cta";
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
      const resInfo = await model.sitePage.create(reqDetails);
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
      const [resInfo] = await model.sitePage.update(reqDetails, {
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
