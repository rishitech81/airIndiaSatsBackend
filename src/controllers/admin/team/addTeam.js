import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

/**
 * addTeam
 * @param req
 * @param res
 */
export const addTeam = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid user id"));
    }
    const totalRecord = await model.team.max("list_order");

    const whl = true;
    let slugName = "";
    let rslug = reqBody.member_name;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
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
      member_name: !reqBody.member_name ? null : reqBody.member_name,
      designation: !reqBody.designation ? null : reqBody.designation,
      description: !reqBody.description ? null : reqBody.description,
      facebook_link: !reqBody.facebook_link ? null : reqBody.facebook_link,
      linkedin_link: !reqBody.linkedin_link ? null : reqBody.linkedin_link,
      twitter_link: !reqBody.twitter_link ? null : reqBody.twitter_link,
      file_path: fileLocation,
      list_order: listOrder,
      slug_name: slugName,
      status: reqBody.status,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: loginUserId,
    };

    const insRes = await model.team.create(inputDetails);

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
