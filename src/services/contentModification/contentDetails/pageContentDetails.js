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
    resultData.changes_data.temp_id = !tempSiteSetting.temp_id ? "" : tempSiteSetting.temp_id;
    resultData.changes_data.site_page_id = !tempSiteSetting.site_page_id
      ? ""
      : tempSiteSetting.site_page_id;
    resultData.type = !tempSiteSetting.key_name ? "" : tempSiteSetting.key_name;
    resultData.page = !tempSiteSetting.page_name ? "" : tempSiteSetting.page_name;
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = !tempSitePage ? {} : await generateData(tempSitePage);
    resultData.changes_data.temp_id = !tempSiteSetting.temp_id ? "" : tempSiteSetting.temp_id;
    resultData.changes_data.site_page_id = !tempSiteSetting.site_page_id
      ? ""
      : tempSiteSetting.site_page_id;
    resultData.previous_data = tempSitePage.earlier_data
      ? await generatePrevData(JSON.parse(tempSitePage.earlier_data))
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.site_page_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
    resultData.type = !tempSiteSetting.key_name ? "" : tempSiteSetting.key_name;
    resultData.page = !tempSiteSetting.page_name ? "" : tempSiteSetting.page_name;
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = !tempSitePage ? {} : await generateData(tempSitePage);
    resultData.previous_data.temp_id = !tempSiteSetting.temp_id ? "" : tempSiteSetting.temp_id;
    resultData.previous_data.site_page_id = !tempSiteSetting.site_page_id
      ? ""
      : tempSiteSetting.site_page_id;
    resultData.type = !tempSiteSetting.key_name ? "" : tempSiteSetting.key_name;
    resultData.page = !tempSiteSetting.page_name ? "" : tempSiteSetting.page_name;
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
  const keyName = `${pageName}.`;
  let pVa = row.page_value ? JSON.parse(row.page_value) : "";
  //page content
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

  //about us page
  if (row.key_name == "about_us.banner") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "about_us.about_text") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "about_us.main_content") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
    if (pVa && pVa.file_path_1) {
      pVa.file_path_1 = pVa.file_path_1.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "about_us.career_cta") {
    if (pVa && pVa.files && pVa.files.length) {
      pVa.files = pVa.files.map((record) => {
        record.image_id = record.image_id ?? "";
        record.file_path = record.file_path.replace(`public/uploads/`, `public/`);
        return record;
      });
    }
  }
  if (row.key_name == "about_us.news_event") {
    pVa = { list: pVa };
  }
  //more about us
  if (row.key_name == "more_about_us.banner") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "more_about_us.about_text") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
    if (pVa && pVa.file_path_1) {
      pVa.file_path_1 = pVa.file_path_1.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "more_about_us.clients") {
    pVa = { list: pVa };
  }
  if (row.key_name == "more_about_us.our_reviews") {
    pVa = { list: pVa };
  }

  data[row.key_name.replace(keyName, "")] = { ...pVa };

  return data;
};

const generatePrevData = async (row) => {
  let data = {};
  const pageName = row.page_name;
  const keyName = `${pageName}.`;
  let pVa = row.page_value ? JSON.parse(row.page_value) : "";
  //page content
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

  //about us page
  if (row.key_name == "about_us.banner") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "about_us.about_text") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "about_us.main_content") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
    if (pVa && pVa.file_path_1) {
      pVa.file_path_1 = pVa.file_path_1.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "about_us.career_cta") {
    if (pVa && pVa.files && pVa.files.length) {
      pVa.files = pVa.files.map((record) => {
        record.image_id = record.image_id ?? "";
        record.file_path = record.file_path.replace(`public/uploads/`, `public/`);
        return record;
      });
    }
  }
  if (row.key_name == "about_us.news_event") {
    pVa = { list: pVa };
  }
  //more about us
  if (row.key_name == "more_about_us.banner") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "more_about_us.about_text") {
    if (pVa && pVa.file_path) {
      pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
    }
    if (pVa && pVa.file_path_1) {
      pVa.file_path_1 = pVa.file_path_1.replace(`public/uploads/`, `public/`);
    }
  }
  if (row.key_name == "more_about_us.clients") {
    pVa = { list: pVa };
  }
  if (row.key_name == "more_about_us.our_reviews") {
    pVa = { list: pVa };
  }

  data[row.key_name.replace(keyName, "")] = { ...pVa };

  return data;
};
