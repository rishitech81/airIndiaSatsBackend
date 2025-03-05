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
    const pageType = reqBody.page_type ? reqBody.page_type : ""; // allowed values privacy-policy/terms-of-service/about-us
    const pageId = reqBody.page_id ? reqBody.page_id : "";
    const pageContent = reqBody.content ? reqBody.content : "";
    const language = "en";
    const pageTitle = reqBody.title ? reqBody.title : "";
    //const publishedDate = reqBody.date ? reqBody.date : "";

    // check for page id existance in custom pages table
    const isExists = await model.cmsPage.findOne({
      attributes: ["id", "title", "slug", "type"],
      where: {
        id: pageId,
        slug: pageType,
        type: "default",
        site_language: language,
      },
    });
    if (!isExists) throw StatusError.badRequest(res.__("Invalid page id or page type"));

    const whl = true;
    let slugName = "";
    let rslug = pageTitle;
    let regenarate = false;
    if (pageTitle != rslug) {
      while (whl) {
        const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
        // check for slug name existance in award table
        const isExists = await model.cmsPage.findOne({
          where: { slug_name: generatedSlug },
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
        slug: pageType,
        type: "custom",
        id: { [Op.ne]: pageId },
        site_language: language,
      },
    });
    if (isExistsTitle) throw StatusError.badRequest(res.__("This page title is already exist"));

    const updateData = {
      title: pageTitle,
      meta: pageTitle,
      body: pageContent,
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
    next(error);
  }
};
