import model from "../../../models/index.js";
import { envs,StatusError } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get gallery for home page details
 * @param req
 * @param res
 * @param next
 */
export const newsGallery = async (req, res, next) => {
  try {
    let getSetting = await model.siteSetting.findOne({
      where: {
        key_name: "home.gallery",
        status: "active"
      },
      attributes: ["setting_value"],
    });
    let getGallery = [];
    let results = {title:"",description:"",gallery:[]};
    if(getSetting && JSON.parse(getSetting.setting_value)){
      const getSettingObj = JSON.parse(getSetting.setting_value);
      const setIds = getSettingObj.gallery;
      results.title = getSettingObj.title;
      results.description = getSettingObj.description;
      if(setIds && setIds.length>0){
        getGallery = await model.gallery.findAll({
          where: {
            status: "active",
            id: { [Op.in]: setIds } 
          },
          attributes: [[
            fn(
              "REPLACE",
              col("file_path"),
              `public/uploads/`,
              `${envs.apiBaseUrl}api/v1/public/`,
            ),
            "file_path",
          ]],
          order: [["id", "desc"]],
          limit:2
        });
      }
    }
    if(getGallery && getGallery.length>0){
      results.gallery = getGallery; 
    }
    if(results){
      res.ok(results);
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
