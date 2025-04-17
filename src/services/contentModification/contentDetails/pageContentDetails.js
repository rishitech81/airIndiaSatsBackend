import model from "../../../models/index.js";

export const pageContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "site_page_id",
    "key_name",
    "page_name",
    "page_value",
    "status",
    "created_at",
    "earlier_data",
  ];

  const tempSitePage = await model.tempSitePage.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = !tempSitePage ? {} : await generateData(tempSitePage);
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = !tempSitePage ? {} : await generateData(tempSitePage);
    resultData.previous_data = tempSitePage.earlier_data
      ? await generateData(JSON.parse(tempSitePage.earlier_data))
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.site_page_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = !tempSitePage ? {} : await generateData(tempSitePage);
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};

const generateData = async (row) => {
  let data = {};
  const pageName = row.page_name;
  let pVa = row.page_value ? JSON.parse(row.page_value) : "";

  if (row.key_name == `${pageName}.banner`) {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == `${pageName}.bottom_content`) {
    if (pVa && pVa.list_content && pVa.list_content.file_path) {
      pVa.list_content.file_path = pVa.list_content.file_path.replace(`public/uploads/`, `public/`);
    }
    if (pVa && pVa.list_content_1 && pVa.list_content_1.file_path) {
      pVa.list_content_1.file_path = pVa.list_content_1.file_path.replace(
        `public/uploads/`,
        `public/`,
      );
    }
    if (pVa && pVa.list_content_2 && pVa.list_content_2.file_path) {
      pVa.list_content_2.file_path = pVa.list_content_2.file_path.replace(
        `public/uploads/`,
        `public/`,
      );
    }
    if (pVa && pVa.list_content_3 && pVa.list_content_3.file_path) {
      pVa.list_content_3.file_path = pVa.list_content_3.file_path.replace(
        `public/uploads/`,
        `public/`,
      );
    }
  }
  if (row.key_name == "news_event.about_text" || row.key_name == "awards.about_text") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
    if (pVa && pVa.file_path_1) {
      pVa.file_path_1 = pVa.file_path_1.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "success_story.about_text" || row.key_name == "service.about_text") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
  }
  data[row.key_name.replace(keyName, "")] = { ...pVa };
  return data;
};
