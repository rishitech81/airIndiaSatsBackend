import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * editTeam
 * @param req
 * @param res
 */
export const editTeam = async (req, res, next) => {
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
    // check for id existance in table
    const isExists = await model.team.findOne({
      attributes: ["id", "member_name", "created_by", "file_path"],
      where: {
        id: id,
      },
    });
    if (!isExists) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    const whl = true;
    let slugName = "";
    let rslug = reqBody.member_name;
    let regenarate = false;
    if (isExists.member_name != rslug) {
      while (whl) {
        const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
        // check for slug name existance in award table
        const isExists = await model.team.findOne({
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
      slugName = isExists.slug_name;
    }
    let fpath = fileLocation ? fileLocation : isExists?.file_path;
    let requestDetails = {
      member_name: !reqBody.member_name ? null : reqBody.member_name,
      designation: !reqBody.designation ? null : reqBody.designation,
      description: !reqBody.description ? null : reqBody.description,
      facebook_link: !reqBody.facebook_link ? null : reqBody.facebook_link,
      linkedin_link: !reqBody.linkedin_link ? null : reqBody.linkedin_link,
      twitter_link: !reqBody.twitter_link ? null : reqBody.twitter_link,
      file_path: fpath,
      slug_name: slugName,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [upResp] = await model.team.update(requestDetails, {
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
