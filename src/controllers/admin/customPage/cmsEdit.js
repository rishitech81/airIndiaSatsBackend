import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { Op } from "sequelize";

/**
 * cmsEdit
 * @param req
 * @param res
 */
export const cmsEdit = async (req, res, next) => {
  try {
    const userId = req.userDetails.userId;
    const reqBody = req.body;
    const pageId = reqBody.page_id ? reqBody.page_id : "";
    const pageContent = reqBody.content ? reqBody.content : "";
    const language = "en";
    const pageTitle = reqBody.title ? reqBody.title : "";
    const pageStatus = reqBody.status ? reqBody.status : "";
    const pageBannerTitle = reqBody.banner_text ? reqBody.banner_text : "";
    //const publishedDate = reqBody.date ? reqBody.date : "";

    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    // check for page id existance in custom pages table
    const isExists = await model.cmsPage.findOne({
      //attributes: ["id", "title", "slug", "type"],
      where: {
        id: pageId,
        type: "custom",
        site_language: language,
      },
    });
    if (!isExists) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid page id or page type"));
    }

    const whl = true;
    let slugName = "";
    let rslug = pageTitle;
    let regenarate = false;
    if (pageTitle != rslug) {
      while (whl) {
        const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
        // check for slug name existance in award table
        const isExists = await model.cmsPage.findOne({
          where: { slug: generatedSlug },
          attributes: ["id", "slug"],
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
      slugName = isExists.slug;
    }

    // check duplicate page title exists
    const isExistsTitle = await model.cmsPage.findOne({
      attributes: ["id", "title", "slug", "type"],
      where: {
        title: pageTitle,
        type: "custom",
        id: { [Op.ne]: pageId },
        site_language: language,
      },
    });
    if (isExistsTitle) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("This page title is already exist"));
    }
    let fpath = fileLocation ? fileLocation : isExists?.file_path;
    const updateData = {
      title: pageTitle,
      meta: pageTitle,
      body: pageContent,
      status: pageStatus,
      display_text: pageBannerTitle,
      file_path: fpath,
      updated_by: userId,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
    };
    await model.cmsPage.update(updateData, {
      where: { id: pageId },
    });
    res.ok({
      message: res.__("Content updated successfully."),
    });
  } catch (error) {
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
