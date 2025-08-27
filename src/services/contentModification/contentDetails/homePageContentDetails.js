import model from "../../../models/index.js";
import { Op, fn, col } from "sequelize";
import { GLOBAL_PARAMS } from "../../../utils/constants.js";

export const homePageContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "setting_id",
    "key_name",
    "setting_name",
    "setting_value",
    "status",
    "created_at",
    "earlier_data",
  ];

  const tempSiteSetting = await model.tempSiteSetting.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = !tempSiteSetting ? {} : await generateData(tempSiteSetting);
    resultData.changes_data.temp_id = !tempSiteSetting.temp_id ? "" : tempSiteSetting.temp_id;
    resultData.changes_data.setting_id = !tempSiteSetting.setting_id
      ? ""
      : tempSiteSetting.setting_id;
    resultData.previous_data = {};
    resultData.type = !tempSiteSetting.key_name
      ? ""
      : GLOBAL_PARAMS.SITE_KEY[tempSiteSetting.key_name];
  } else if (status == "edit") {
    resultData.changes_data = !tempSiteSetting ? {} : await generateData(tempSiteSetting);
    resultData.changes_data.temp_id = !tempSiteSetting.temp_id ? "" : tempSiteSetting.temp_id;
    resultData.changes_data.setting_id = !tempSiteSetting.setting_id
      ? ""
      : tempSiteSetting.setting_id;
    resultData.previous_data = tempSiteSetting.earlier_data
      ? await generatePrevData(JSON.parse(tempSiteSetting.earlier_data))
      : {};
    resultData.type = !tempSiteSetting.key_name
      ? ""
      : GLOBAL_PARAMS.SITE_KEY[tempSiteSetting.key_name];
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.setting_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = !tempSiteSetting ? {} : await generateData(tempSiteSetting);
    resultData.previous_data.temp_id = !tempSiteSetting.temp_id ? "" : tempSiteSetting.temp_id;
    resultData.previous_data.setting_id = !tempSiteSetting.setting_id
      ? ""
      : tempSiteSetting.setting_id;
    resultData.type = !tempSiteSetting.key_name
      ? ""
      : GLOBAL_PARAMS.SITE_KEY[tempSiteSetting.key_name];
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
  if (row.key_name == "home.aboutAirIndiaSats") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data = { ...data, ...pData };
    } else {
      data.setting_id = "";
    }
  }
  if (row.key_name == "home.page.sat_offer") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.homeSec2_main_heading = pData.heading_text_1 ?? "";
      data.homeSec2_sub_heading = pData.heading_text_2 ?? "";
      data.homeSec2_description = pData.description ?? "";
      data.homeSec2_image = pData.file_path
        ? pData.file_path.replace(`public/uploads/`, `public/`)
        : "";
    } else {
      data.setting_id = "";
      data.homeSec2_main_heading = "";
      data.homeSec2_sub_heading = "";
      data.homeSec2_description = "";
      data.homeSec2_image = "";
    }
  }
  if (row.key_name == "home.page.awards_certificates") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data = { ...data, ...pData };
    } else {
      data.setting_id = "";
    }
    let awardIds = [];
    awardIds = !data?.awards?.list ? [] : data.awards.list;

    let getAwards = [];
    if (awardIds && awardIds.length > 0) {
      getAwards = await model.award.findAll({
        where: {
          status: "active",
          id: { [Op.in]: awardIds },
        },
        attributes: ["id", "uuid", "award_title", "slug_name", "award_description"],
        include: [
          {
            attributes: [
              [
                fn("REPLACE", col("awardImages.file_path"), `public/uploads/`, `public/`),
                "file_path",
              ],
            ],
            model: model.awardImage,
            where: { status: "active" },
            required: false,
          },
        ],
        //order: [["id", "desc"]],
      });
    }
    if (getAwards && getAwards.length > 0) {
      getAwards = getAwards.map((record) => {
        record.dataValues.award_images =
          record.dataValues.awardImages.length > 0 ? record.dataValues.awardImages : [];
        delete record.dataValues.awardImages;
        return record;
      });
    }
    data.award_list = getAwards;
  }
  if (row.key_name == "home.blog") {
    let getBlog = [];
    if (row && row.setting_value && JSON.parse(row.setting_value).length > 0) {
      getBlog = await model.blog.findAll({
        where: {
          status: "active",
          id: { [Op.in]: JSON.parse(row.setting_value) },
        },
        attributes: ["id", "uuid", "blog_title", "slug_name", "blog_short_description"],
        include: [
          {
            attributes: [
              [
                fn("REPLACE", col("blogImages.file_path"), `public/uploads/`, `public/`),
                "file_path",
              ],
            ],
            model: model.blogImage,
            where: { status: "active" },
            required: false,
          },
        ],
        //order: [["id", "desc"]],
      });
    } else {
      getBlog = [];
    }

    if (getBlog && getBlog.length > 0) {
      getBlog = getBlog.map((record) => {
        record.dataValues.blog_images =
          record.dataValues.blogImages.length > 0 ? record.dataValues.blogImages : [];
        delete record.dataValues.blogImages;
        return record;
      });
    }
    data = { setting_id: !row.id ? "" : row.id, results: getBlog };
  }
  if (row.key_name == "home.page.career") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.title = pData.title ?? "";
      data.description = pData.description ?? "";
      data.file_path = pData.file_path ? pData.file_path.replace(`public/uploads/`, `public/`) : "";
      data.certifcates =
        pData.certifcates && pData.certifcates.length > 0
          ? pData.certifcates.map((rec) => {
              rec.file_path = rec.file_path
                ? rec.file_path.replace(`public/uploads/`, `public/`)
                : "";
              return rec;
            })
          : [];
    } else {
      data.setting_id = "";
      data.title = "";
      data.description = "";
      data.file_path = "";
      data.certifcates = [];
    }
  }
  if (row.key_name == "home.gallery") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data = { ...data, ...pData };
      let getGallery = [];
      if (pData && pData.gallery && pData.gallery.length > 0) {
        getGallery = await model.gallery.findAll({
          where: {
            status: "active",
            id: { [Op.in]: pData.gallery },
          },
          attributes: [
            "id",
            "uuid",
            "title",
            [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
            "file_type",
          ],
        });
      }
      data.gallery = getGallery;
    } else {
      data.setting_id = "";
      data.gallery = [];
    }
  }
  if (row.key_name == "home.page.landing_info") {
    if (row && row.setting_value) {
      const pData = row.setting_value ? JSON.parse(row.setting_value) : [];
      data = pData.map((record) => {
        return {
          id: record.id ?? "",
          setting_id: row.id ?? "",
          hero_sec_main_heading: record.heading_text_1 ?? "",
          hero_sec_sub_heading: record.heading_text_2 ?? "",
          file_type: record.file_type ?? "",
          hero_sec_image_video: record.file_path
            ? record.file_path.replace(`public/uploads/`, `public/`)
            : "",
        };
      });
    }
  }
  if (row.key_name == "home.aboutAirIndiaSatsGallery") {
    if (row && row.setting_value) {
      const pData = row.setting_value ? JSON.parse(row.setting_value) : {};
      data = pData;
      data.setting_id = row.id ?? "";
      data.images = pData.images.map((record) => {
        return {
          id: record.id ?? "",
          setting_id: row.id ?? "",
          file_path: record.file_path ? record.file_path.replace(`public/uploads/`, `public/`) : "",
        };
      });
    }
  }
  if (row.key_name == "home.page.transport_solutions") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.sec3_main_heading = pData.heading_text_1 ?? "";
      data.sec3_sub_heading = pData.heading_text_2 ?? "";
      data.sec3_title1 = pData.list[0].name ?? "";
      data.sec3_des1 = pData.list[0].short_description ?? "";
      data.sec3_link1 = pData.list[0].detail_link ?? "";
      data.sec3_title2 = pData.list[1].name ?? "";
      data.sec3_des2 = pData.list[1].short_description ?? "";
      data.sec3_link2 = pData.list[1].detail_link ?? "";
      data.sec3_title3 = pData.list[2].name ?? "";
      data.sec3_des3 = pData.list[2].short_description ?? "";
      data.sec3_link3 = pData.list[2].detail_link ?? "";
      data.homeSec3_image = pData.file_path
        ? pData.file_path.replace(`public/uploads/`, `public/`)
        : "";
    } else {
      data.setting_id = "";
      data.sec3_main_heading = "";
      data.sec3_sub_heading = "";
      data.sec3_title1 = "";
      data.sec3_des1 = "";
      data.sec3_link1 = "";
      data.sec3_title2 = "";
      data.sec3_des2 = "";
      data.sec3_link2 = "";
      data.sec3_title3 = "";
      data.sec3_des3 = "";
      data.sec3_link3 = "";
      data.homeSec3_image = "";
    }
  }
  if (row.key_name == "home.news_event") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.title = pData.title ?? "";
      data.description = pData.description ?? "";
      let getNews = [];
      if (pData && pData.news && pData.news.length > 0) {
        getNews = await model.news.findAll({
          where: {
            status: "active",
            id: { [Op.in]: pData.news },
          },
          attributes: ["id", "uuid", "title", "short_description", "type"],
          include: [
            {
              attributes: [
                [
                  fn("REPLACE", col("newsImages.file_path"), `public/uploads/`, `public/`),
                  "file_path",
                ],
              ],
              model: model.newsImage,
              where: { status: "active" },
              required: false,
            },
          ],
        });
      }
      if (getNews && getNews.length > 0) {
        getNews = getNews.map((record) => {
          record.dataValues.news_images =
            record.dataValues.newsImages.length > 0 ? record.dataValues.newsImages : [];
          delete record.dataValues.newsImages;
          return record;
        });
      }
      data.news = getNews;
      let getClientTele = [];
      if (pData && pData.client_tele && pData.client_tele.length > 0) {
        getClientTele = await model.client.findAll({
          where: {
            status: "active",
            id: { [Op.in]: pData.client_tele },
          },
          attributes: [
            "id",
            "uuid",
            "client_name",
            "company_name",
            "designation",
            [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
          ],
          //limit: 4,
        });
      }
      data.client_tele = getClientTele;
    } else {
      data.setting_id = "";
      data.news = [];
      data.client_tele = [];
    }
  }
  if (row.key_name == "home.popular_services") {
    let getServices = [];
    if (row && JSON.parse(row.setting_value).length > 0) {
      getServices = await model.service.findAll({
        where: {
          status: "active",
          id: { [Op.in]: JSON.parse(row.setting_value) },
        },
        attributes: [
          "id",
          "uuid",
          "name",
          [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
        ],
        //order: [["id", "desc"]],
      });
    }
    data = { setting_id: !row.id ? "" : row.id, results: getServices ?? [] };
  }
   if (row.key_name == "home.page.contact_us") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.heading_text_1 = pData.heading_text_1 ?? "";
      data.heading_text_2 = pData.heading_text_2 ?? "";
      
    } else {
      data.setting_id = "";
      data.heading_text_1 = "";
      data.heading_text_2 = "";
    }
  }
  return data;
};

const generatePrevData = async (row) => {
  let data = {};
  if (row.key_name == "home.aboutAirIndiaSats") {
    if (row && row.setting_value) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data = { ...data, ...pData };
    } else {
      data.setting_id = "";
    }
  }
  if (row.key_name == "home.page.sat_offer") {
    if (row && JSON.parse(row.setting_value)) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.homeSec2_main_heading = pData.heading_text_1 ?? "";
      data.homeSec2_sub_heading = pData.heading_text_2 ?? "";
      data.homeSec2_description = pData.description ?? "";
      data.homeSec2_image = pData.file_path
        ? pData.file_path.replace(`public/uploads/`, `public/`)
        : "";
    } else {
      data.setting_id = "";
      data.homeSec2_main_heading = "";
      data.homeSec2_sub_heading = "";
      data.homeSec2_description = "";
      data.homeSec2_image = "";
    }
  }
  if (row.key_name == "home.page.awards_certificates") {
    if (row && JSON.parse(row.setting_value)) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data = { ...data, ...pData };
    } else {
      data.setting_id = "";
    }
    let awardIds = [];
    awardIds = !data?.awards?.list ? [] : data.awards.list;

    let getAwards = [];
    if (awardIds && awardIds.length > 0) {
      getAwards = await model.award.findAll({
        where: {
          status: "active",
          id: { [Op.in]: awardIds },
        },
        attributes: ["id", "uuid", "award_title", "slug_name", "award_description"],
        include: [
          {
            attributes: [
              [
                fn("REPLACE", col("awardImages.file_path"), `public/uploads/`, `public/`),
                "file_path",
              ],
            ],
            model: model.awardImage,
            where: { status: "active" },
            required: false,
          },
        ],
        //order: [["id", "desc"]],
      });
    }
    if (getAwards && getAwards.length > 0) {
      getAwards = getAwards.map((record) => {
        record.dataValues.award_images =
          record.dataValues.awardImages.length > 0 ? record.dataValues.awardImages : [];
        delete record.dataValues.awardImages;
        return record;
      });
    }
    data.award_list = getAwards;
  }
  if (row.key_name == "home.blog") {
    let getBlog = [];
    if (row && row.setting_value && JSON.parse(row.setting_value).length > 0) {
      getBlog = await model.blog.findAll({
        where: {
          status: "active",
          id: { [Op.in]: JSON.parse(row.setting_value) },
        },
        attributes: ["id", "uuid", "blog_title", "slug_name", "blog_short_description"],
        include: [
          {
            attributes: [
              [
                fn("REPLACE", col("blogImages.file_path"), `public/uploads/`, `public/`),
                "file_path",
              ],
            ],
            model: model.blogImage,
            where: { status: "active" },
            required: false,
          },
        ],
        //order: [["id", "desc"]],
      });
    } else {
      getBlog = [];
    }

    if (getBlog && getBlog.length > 0) {
      getBlog = getBlog.map((record) => {
        record.dataValues.blog_images =
          record.dataValues.blogImages.length > 0 ? record.dataValues.blogImages : [];
        delete record.dataValues.blogImages;
        return record;
      });
    }
    data = { setting_id: !row.id ? "" : row.id, results: getBlog };
  }
  if (row.key_name == "home.page.career") {
    if (row && JSON.parse(row.setting_value)) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.title = pData.title ?? "";
      data.description = pData.description ?? "";
      data.file_path = pData.file_path ? pData.file_path.replace(`public/uploads/`, `public/`) : "";
      data.certifcates =
        pData.certifcates && pData.certifcates.length > 0
          ? pData.certifcates.map((rec) => {
              rec.file_path = rec.file_path
                ? rec.file_path.replace(`public/uploads/`, `public/`)
                : "";
              return rec;
            })
          : [];
    } else {
      data.setting_id = "";
      data.title = "";
      data.description = "";
      data.file_path = "";
      data.certifcates = [];
    }
  }
  if (row.key_name == "home.gallery") {
    if (row && JSON.parse(row.setting_value)) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data = { ...data, ...pData };
      let getGallery = [];
      if (pData && pData.gallery && pData.gallery.length > 0) {
        getGallery = await model.gallery.findAll({
          where: {
            status: "active",
            id: { [Op.in]: pData.gallery },
          },
          attributes: [
            "id",
            "uuid",
            "title",
            [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
            "file_type",
          ],
        });
      }
      data.gallery = getGallery;
    } else {
      data.setting_id = "";
      data.gallery = [];
    }
  }
  if (row.key_name == "home.page.landing_info") {
    if (row && row.setting_value) {
      const pData = row.setting_value ? JSON.parse(row.setting_value) : [];
      data = pData.map((record) => {
        return {
          id: record.id ?? "",
          setting_id: row.id ?? "",
          hero_sec_main_heading: record.heading_text_1 ?? "",
          hero_sec_sub_heading: record.heading_text_2 ?? "",
          file_type: record.file_type ?? "",
          hero_sec_image_video: record.file_path
            ? record.file_path.replace(`public/uploads/`, `public/`)
            : "",
        };
      });
    }
  }
  if (row.key_name == "home.aboutAirIndiaSatsGallery") {
    if (row && JSON.parse(row.setting_value)) {
      const pData = row.setting_value ? JSON.parse(row.setting_value) : {};
      data = pData;
      data.setting_id = row.id ?? "";
      data.images = pData.images.map((record) => {
        return {
          id: record.id ?? "",
          setting_id: row.id ?? "",
          file_path: record.file_path ? record.file_path.replace(`public/uploads/`, `public/`) : "",
        };
      });
    }
  }
  if (row.key_name == "home.page.transport_solutions") {
    if (row && JSON.parse(row.setting_value)) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.sec3_main_heading = pData.heading_text_1 ?? "";
      data.sec3_sub_heading = pData.heading_text_2 ?? "";
      data.sec3_title1 = pData.list && pData.list[0].name ? pData.list[0].name : "";
      data.sec3_des1 =
        pData.list && pData.list[0].short_description ? pData.list[0].short_description : "";
      data.sec3_link1 = pData.list && pData.list[0].detail_link ? pData.list[0].detail_link : "";
      data.sec3_title2 = pData.list && pData.list[1].name ? pData.list[1].name : "";
      data.sec3_des2 =
        pData.list && pData.list[1].short_description ? pData.list[1].short_description : "";
      data.sec3_link2 = pData.list && pData.list[1].detail_link ? pData.list[1].detail_link : "";
      data.sec3_title3 = pData.list && pData.list[2].name ? pData.list[2].name : "";
      data.sec3_des3 =
        pData.list && pData.list[2].short_description ? pData.list[2].short_description : "";
      data.sec3_link3 = pData.list && pData.list[2].detail_link ? pData.list[2].detail_link : "";
      data.homeSec3_image = pData.file_path
        ? pData.file_path.replace(`public/uploads/`, `public/`)
        : "";
    } else {
      data.setting_id = "";
      data.sec3_main_heading = "";
      data.sec3_sub_heading = "";
      data.sec3_title1 = "";
      data.sec3_des1 = "";
      data.sec3_link1 = "";
      data.sec3_title2 = "";
      data.sec3_des2 = "";
      data.sec3_link2 = "";
      data.sec3_title3 = "";
      data.sec3_des3 = "";
      data.sec3_link3 = "";
      data.homeSec3_image = "";
    }
  }
  if (row.key_name == "home.news_event") {
    if (row && JSON.parse(row.setting_value)) {
      const pData = JSON.parse(row.setting_value);
      data.setting_id = row.id ?? "";
      data.title = pData.title ?? "";
      data.description = pData.description ?? "";
      let getNews = [];
      if (pData && pData.news && pData.news.length > 0) {
        getNews = await model.news.findAll({
          where: {
            status: "active",
            id: { [Op.in]: pData.news },
          },
          attributes: ["id", "uuid", "title", "short_description", "type"],
          include: [
            {
              attributes: [
                [
                  fn("REPLACE", col("newsImages.file_path"), `public/uploads/`, `public/`),
                  "file_path",
                ],
              ],
              model: model.newsImage,
              where: { status: "active" },
              required: false,
            },
          ],
        });
      }
      if (getNews && getNews.length > 0) {
        getNews = getNews.map((record) => {
          record.dataValues.news_images =
            record.dataValues.newsImages.length > 0 ? record.dataValues.newsImages : [];
          delete record.dataValues.newsImages;
          return record;
        });
      }
      data.news = getNews;
      let getClientTele = [];
      if (pData && pData.client_tele && pData.client_tele.length > 0) {
        getClientTele = await model.client.findAll({
          where: {
            status: "active",
            id: { [Op.in]: pData.client_tele },
          },
          attributes: [
            "id",
            "uuid",
            "client_name",
            "company_name",
            "designation",
            [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
          ],
          //limit: 4,
        });
      }
      data.client_tele = getClientTele;
    } else {
      data.setting_id = "";
      data.news = [];
      data.client_tele = [];
    }
  }
  if (row.key_name == "home.popular_services") {
    let getServices = [];
    if (row && JSON.parse(row.setting_value).length > 0) {
      getServices = await model.service.findAll({
        where: {
          status: "active",
          id: { [Op.in]: JSON.parse(row.setting_value) },
        },
        attributes: [
          "id",
          "uuid",
          "name",
          [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
        ],
        //order: [["id", "desc"]],
      });
    }
    data = { setting_id: !row.id ? "" : row.id, results: getServices ?? [] };
  }
  if (row.key_name == "home.page.contact_us") {
  if (row && row.setting_value) {
        const pData = JSON.parse(row.setting_value);
        data.setting_id = row.id ?? "";
        data = { ...data, ...pData };
      } else {
        data.setting_id = "";
      }
    }
  return data;
};
