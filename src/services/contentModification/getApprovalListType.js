import model from "../../models/index.js";
import { GLOBAL_PARAMS } from "../../utils/constants.js";

/**
 * getApprovalListType
 * @param tempId
 * @param requestFor
 */
export const getApprovalListType = async (tempId, requestFor) => {
  try {
    let retStr = "";
    if (requestFor == "home_page") {
      const tempSiteSetting = await model.tempSiteSetting.findOne({
        attributes: ["key_name"],
        where: { id: tempId },
      });
      retStr = tempSiteSetting.key_name
        ? GLOBAL_PARAMS.SITE_CONTENT_KEY[tempSiteSetting.key_name]
        : "";
    }
    if (requestFor == "page_content") {
      const tempSitePage = await model.tempSitePage.findOne({
        attributes: ["key_name", "page_name"],
        where: { id: tempId },
      });
      retStr = tempSitePage.key_name ? GLOBAL_PARAMS.PAGE_CONTENT_KEY[tempSitePage.key_name] : "";
    }

    if (requestFor == "custom_pages") {
      const tempSitePage = await model.tempCmsPage.findOne({
        attributes: ["title"],
        where: { id: tempId },
      });
      retStr = tempSitePage.title ? `${tempSitePage.title}(CMS Page)` : "";
    }
    if (requestFor == "pages") {
      const tempSitePage = await model.tempCmsCustomPage.findOne({
        attributes: ["page_title"],
        where: { id: tempId },
      });
      retStr = tempSitePage.page_title ? `${tempSitePage.page_title} (Custom Page)` : "";
    }

    return retStr;
  } catch (error) {
    console.log(error);
    //next(error);
    return "";
  }
};
