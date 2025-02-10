import model from "../../../models/index.js";
import { Sequelize, Op, col } from "sequelize";
import { StatusError, envs } from "../../../config/index.js";

/**
 * heroSectionDetails
 * @param req
 * @param res
 */
export const heroSectionDetails = async (req, res, next) => {
  try {
    //const reqBody = req.params;
    //const setId = reqBody.id ? reqBody.id : "";
    //if (!setId) throw StatusError.badRequest(res.__("Invalid id"));
    const checkId = await model.siteSetting.count({
      where:{key_name:'home.page.landing_info'},
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    let resultData = {};
    const condition = { key_name: 'home.page.landing_info' };
    const result = await model.siteSetting.findOne({
      where: condition,
    });

    if (result && result.setting_value) {
      const pData = JSON.parse(result.setting_value);
      resultData.setting_id = result.id??"";
      resultData.hero_sec_main_heading = pData[0].heading_text_1??"";
      resultData.hero_sec_sub_heading = pData[0].heading_text_2??"";
      resultData.hero_sec_image_video = pData[0].file_path?pData[0].file_path.replace(`public/uploads/`,`${envs.siteUrl}api/v1/public/`):'';
    } else {
      resultData.setting_id = "";
      resultData.hero_sec_main_heading = "";
      resultData.hero_sec_sub_heading = "";
      resultData.hero_sec_image_video = "";
    }

    res.ok(resultData ? resultData : {});
  } catch (error) {
    console.log(error);
    next(error);
  }
};
