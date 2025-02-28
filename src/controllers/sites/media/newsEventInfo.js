import model from "../../../models/index.js";
import { Op } from "sequelize";

/**
 *get new event  Info for new event page
 * @param req
 * @param res
 * @param next
 */
export const newsEventInfo = async (req, res, next) => {
  try {
    const keyName = "news_event.";
    let getInfo = await model.sitePage.findAll({
      where: {
        page_name: "news_event",
        key_name: { [Op.like]: `%${keyName}%` },
        status: "active",
      },
      attributes: ["key_name", "page_value"],
    });
    let data = {};
    if (getInfo && getInfo.length > 0) {
      for (const row of getInfo) {
        let pVa = row.page_value ? JSON.parse(row.page_value) : "";

        if (row.key_name == "news_event.banner") {
          if (pVa && pVa.file_path) {
            pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
          }
        }
        if (row.key_name == "news_event.about_text") {
          if (pVa && pVa.file_path) {
            pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
          }
          if (pVa && pVa.file_path_1) {
            pVa.file_path_1 = pVa.file_path_1.replace(`public/uploads/`, `public/`);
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
