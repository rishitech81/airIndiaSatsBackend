import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { customDateTimeHelper, generalHelper } from "../../../helpers/index.js";

/**
 * cmsAdd
 * @param req
 * @param res
 */
export const cmsAdd = async (req, res, next) => {
  try {
    const userId = req.userDetails.userId;
    const reqBody = req.body;
    const pageTitle = reqBody.title ? reqBody.title : "";
    const pageBannerTitle = reqBody.banner_text ? reqBody.banner_text : "";
    //const publishedDate = reqBody.date ? reqBody.date : "";
    const pageContent = reqBody.content ? reqBody.content : "";
    const language = "en";
    const pageStatus = reqBody.status ? reqBody.status : "";

    // check duplicate page title exists
    const isExists = await model.cmsPage.findOne({
      attributes: ["id", "title", "slug", "type"],
      where: {
        title: pageTitle,
        type: "custom",
        site_language: language,
      },
    });
    if (isExists) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("This page title is already exist"));
    }

    const whl = true;
    let slugName = "";
    let rslug = pageTitle;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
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

    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    const dataObj = {
      title: pageTitle,
      body: pageContent,
      slug: slugName,
      type: "custom",
      site_language: language,
      display_text: pageBannerTitle,
      file_path: fileLocation,
      user_id: userId,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: userId,
      status: pageStatus,
    };
    await model.cmsPage.create(dataObj);
    res.ok({
      message: res.__("Page details added successfully."),
    });
  } catch (error) {
    console.log(error);
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
