import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";
import { generalHelper } from "../../../helpers/index.js";
/**
 *get site general details
 * @param req
 * @param res
 * @param next
 */
export const siteInfo = async (req, res, next) => {
  try {
    const keyName = "site.";
    let getInfo = await model.siteSetting.findAll({
      where: {
        key_name: { [Op.like]: `%${keyName}%` },
        status: "active",
      },
      attributes: ["key_name", "setting_value"],
    });
    let data = {};
    if (getInfo && getInfo.length > 0) {
      for (const row of getInfo) {
        let setVal;
        if (row.setting_value) {
          if (await generalHelper.isJson(row.setting_value)) {
            setVal = JSON.parse(row.setting_value);
          } else {
            setVal = row.setting_value;
          }
        } else {
          setVal = "";
        }
        if (row.key_name == "site.logo") {
          if (setVal) {
            setVal = setVal.replace(`public/uploads/`, `public/`);
          }
        }
        data[row.key_name.replace(keyName, "")] = setVal;
      }
    }
    //find custom page menu
    const getCustomPage = await model.cmsPage.findAll({
      where: {
        type: "custom",
        status: "active",
      },
      attributes: [
        ["title", "menu_name"],
        ["slug", "page"],
      ],
    });
    data.custom_menus = getCustomPage;
    // if (data) {
    //   res.ok(data);
    // } else {
    //   throw StatusError.notFound(res.__("data not found"));
    // }
    res.ok(data);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
