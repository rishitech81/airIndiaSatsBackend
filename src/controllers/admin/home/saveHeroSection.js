import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper} from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * saveHeroSection
 * @param req
 * @param res
 */
export const saveHeroSection = async (req, res, next) => {
  try {
      const reqBody = req.body;
      const loginUserId = req.userDetails.userId;
      const setId = reqBody.id ? reqBody.id : "";
      let fileLocation = "";
      let fileName = "";
      if (req.file) {
        const fileDetails = req.file;
        fileName = fileDetails.filename ? fileDetails.filename : "";
        fileLocation = fileDetails.destination ? fileDetails.destination+'/'+fileName : "";
      }
      
      let condition =  {
        key_name: 'home.page.landing_info'
      };
      if(setId) {
        condition.id = setId;
        // if(req.file.path)
        //   customFileHelper.customFileUnlink(fs,req.file.path);
        // throw StatusError.badRequest(res.__("Invalid id"));
      }
      
      // check for settings id existance in table
      const isExists = await model.siteSetting.findOne({
        where: condition,
      });

      if (!isExists && setId) {
        if(req.file.path)
          customFileHelper.customFileUnlink(fs,req.file.path);
        throw StatusError.badRequest(res.__("Invalid id"));
        
      }
      let oldImag = "";
      if(isExists){
        const oldData = isExists.setting_value?JSON.parse(isExists.setting_value):"";
        if(oldData[0].file_path){
          oldImag = oldData[0].file_path??"";
        }
      }
      // add details
      let reqDetails = {
        setting_value: JSON.stringify([{heading_text_1: reqBody.hero_sec_main_heading??"", heading_text_2: reqBody.hero_sec_sub_heading??"", file_path: fileLocation?fileLocation:oldImag, file_type: "image"}]),
      };
      if (!isExists && !setId) {
        reqDetails.key_name ='home.page.landing_info';
        reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
        reqDetails.created_by = loginUserId;
      } else {
        reqDetails.updated_at= await customDateTimeHelper.getCurrentDateTime();
        reqDetails.updated_by= loginUserId;
      }
      const [resInfo] = await model.siteSetting.update(reqDetails, {
        where: condition,
      });
    if(resInfo>0){
      if(req.file.path && oldImag)
        customFileHelper.customFileUnlink(fs,oldImag);
      res.ok({
        message: res.__("success"),
      });
    } else {
      if(req.file.path)
        customFileHelper.customFileUnlink(fs,req.file.path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    if(req.file)
      customFileHelper.customFileUnlink(fs,req.file.path);
    next(error);
  }
};
