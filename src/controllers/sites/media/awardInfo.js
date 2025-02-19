import model from "../../../models/index.js";
import { Op } from "sequelize";

/**
 *get award Info for award page
 * @param req
 * @param res
 * @param next
 */
export const awardInfo = async (req, res, next) => {
  try {
    const keyName = "awards.";
    let getInfo = await model.sitePage.findAll({
      where: {
        page_name: "awards",
        key_name: { [Op.like]: `%${keyName}%` },
        status: "active",
      },
      attributes: ["key_name", "page_value"],
    });
    let data = {};
    if (getInfo && getInfo.length > 0) {
      for (const row of getInfo) {
        let pVa = row.page_value ? JSON.parse(row.page_value) : "";

        if (row.key_name == "awards.banner") {
          if (pVa && pVa.file_path) {
            pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
          }
        }
        if (row.key_name == "awards.about_text") {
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
