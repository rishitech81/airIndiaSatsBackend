import model from "../../../models/index.js";
import { Op } from "sequelize";

/**
 *get success story Info
 * @param req
 * @param res
 * @param next
 */
export const successStoryInfo = async (req, res, next) => {
  try {
    const keyName = "success_story.";
    let getInfo = await model.sitePage.findAll({
      where: {
        page_name: "success_story",
        key_name: { [Op.like]: `%${keyName}%` },
        status: "active",
      },
      attributes: ["key_name", "page_value"],
    });
    let data = {};
    if (getInfo && getInfo.length > 0) {
      for (const row of getInfo) {
        let pVa = row.page_value ? JSON.parse(row.page_value) : "";

        if (row.key_name == "success_story.about_text") {
          if (pVa && pVa.file_path) {
            pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
          }
        }
        if (row.key_name == "success_story.bottom_content") {
          if (pVa && pVa.list_content && pVa.list_content.file_path) {
            pVa.list_content.file_path = pVa.list_content.file_path.replace(
              `public/uploads/`,
              `public/`,
            );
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
        if (row.key_name == "success_story.banner") {
          if (pVa && pVa.file_path) {
            pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
          }
        }
        data[row.key_name.replace(keyName, "")] = pVa;
      }
    }
    if (data) {
      res.ok(data);
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
