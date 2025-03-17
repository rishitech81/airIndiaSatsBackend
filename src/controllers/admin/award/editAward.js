import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import fs from "fs";

/**
 * editAward
 * @param req
 * @param res
 */
export const editAward = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const awardId = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    if (!awardId) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    // check for award id existance in table
    const isExistsRecord = await model.award.findOne({
      attributes: ["id", "award_title", "slug_name", "created_by"],
      where: {
        id: awardId,
      },
    });

    if (!isExistsRecord) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    const whl = true;
    let slugName = "";
    let rslug = reqBody.title;
    let regenarate = false;
    if (isExistsRecord.award_title != rslug) {
      while (whl) {
        const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
        // check for slug name existance in award table
        const isExists = await model.award.findOne({
          where: { slug_name: generatedSlug },
          attributes: ["id", "slug_name"],
        });
        if (!isExists) {
          regenarate = false;
          slugName = generatedSlug;
          break;
        } else {
          regenarate = true;
          rslug = generatedSlug;
        }
      }
    } else {
      slugName = isExistsRecord.slug_name;
    }

    // add details
    let requestDetails = {
      award_title: reqBody.title,
      award_description: reqBody.description ?? null,
      slug_name: slugName,
      website_link: !reqBody.website_link ? null : reqBody.website_link,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upResp] = await model.award.update(requestDetails, {
      where: { id: awardId },
    });

    if (upResp > 0) {
      if (fileName) {
        const oldImage = await model.awardImage.findOne({
          attributes: ["id", "created_by"],
          where: { award_id: awardId },
        });
        const liOrder = await model.awardImage.max("list_order", {
          where: {
            award_id: awardId,
          },
        });
        const uploadImage = {
          award_id: awardId,
          file_name: fileName,
          file_path: fileLocation,
          list_order: (liOrder ?? 0) + 1,
          created_by: loginUserId,
          created_at: await customDateTimeHelper.getCurrentDateTime(),
        };
        const newImg = await model.awardImage.create(uploadImage);
        if (newImg && newImg.id > 0 && oldImage && oldImage.id > 0) {
          const desRes = await model.awardImage.destroy({
            where: { award_id: awardId, id: oldImage.id },
          });
          if (desRes && oldImage.file_path) {
            customFileHelper.customFileUnlink(fs, oldImage.file_path);
          }
        }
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
