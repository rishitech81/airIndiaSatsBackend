import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";

export const approveCmsPageContent = async (action, tempCmsPage, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    let inputDetails = {
      title: tempCmsPage.title,
      body: tempCmsPage.body,
      slug: tempCmsPage.slug,
      meta: tempCmsPage.title,
      site_language: tempCmsPage.site_language,
      user_id: tempCmsPage.user_id,
      status: !tempCmsPage.status ? "active" : tempCmsPage.status,
      created_at: tempCmsPage.created_at,
      created_by: tempCmsPage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.cmsPage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempCmsPage.update(
        {
          cms_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempCmsPage.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      title: !tempCmsPage.title ? null : tempCmsPage.title,
      slug: !tempCmsPage.slug ? null : tempCmsPage.slug,
      meta: !tempCmsPage.meta ? null : tempCmsPage.meta,
      body: !tempCmsPage.body ? null : tempCmsPage.body,
      status: !tempCmsPage.status ? "active" : tempCmsPage.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [upRes] = await model.cmsPage.update(requestDetails, {
      where: { id: tempCmsPage.cms_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    const desRes = await model.cmsPage.destroy({
      where: { id: tempCmsPage.cms_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
