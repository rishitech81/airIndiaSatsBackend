import model from "../../../models/index.js";

export const cmsPageContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "cms_id",
    ["slug", "page_type"],
    ["title", "page_title"],
    ["body", "page_content"],
    "status",
    //["published_at", "date"],
    ["created_at", "date"],
    "earlier_data",
  ];
  const tempCmsPage = await model.tempCmsPage.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempCmsPage ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempCmsPage ?? {};
    resultData.previous_data = {};
    const earlierData = tempCmsPage.earlier_data ? JSON.parse(tempCmsPage.earlier_data) : {};
    if (earlierData) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.cms_id = earlierData.id;
      resultData.previous_data.page_type = earlierData.slug;
      resultData.previous_data.page_title = earlierData.title;
      resultData.previous_data.page_content = earlierData.body;
      resultData.previous_data.status = earlierData.status;
      resultData.previous_data.date = earlierData.created_at;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempCmsPage ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
