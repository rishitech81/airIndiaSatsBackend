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
    if (isExists) throw StatusError.badRequest(res.__("This page title is already exist"));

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

    const dataObj = {
      title: pageTitle,
      body: pageContent,
      slug: slugName,
      type: "custom",
      site_language: language,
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
    next(error);
  }
};
