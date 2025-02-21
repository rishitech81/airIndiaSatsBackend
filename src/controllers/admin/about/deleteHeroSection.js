import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper} from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";

/**
 * deleteHeroSection
 * @param req
 * @param res
 */
export const deleteHeroSection = async (req, res, next) => {
  try {
      const reqBody = req.body;
      const loginUserId = req.userDetails.userId;
      const setId = reqBody.id ? reqBody.id : "";
      const setnId = reqBody.setting_id ? reqBody.setting_id : "";

      let condition =  {
        key_name: 'home.page.landing_info',
        id: setnId
      };
      
      // check for settings id existance in table
      const isExists = await model.siteSetting.findOne({
        where: condition,
      });

      if (!isExists) {
        throw StatusError.badRequest(res.__("Invalid id"));
      }
      
      let oldData = isExists.setting_value?JSON.parse(isExists.setting_value):[];
      const oldIdDataChk = oldData.filter((rec)=>{
        if(rec.id == setId){
          return true;
        } else {
          return false;
        }
      });
      
      if (oldIdDataChk && oldIdDataChk.length==0) {
        throw StatusError.badRequest(res.__("Invalid id"));
      }
      
      let oldImag = "";
      const oldDataRes = oldData.filter((rec)=>{
        if(rec.id == setId){
          if(rec.file_path){
            oldImag = rec.file_path;
          }
          return false;
        } else {
          return true;
        }
      });
  
      // add details
      let reqDetails = {
        setting_value: JSON.stringify(oldDataRes),
        updated_at: await customDateTimeHelper.getCurrentDateTime(),
        updated_by: loginUserId
      };

      const [resInfo] = await model.siteSetting.update(reqDetails, {
        where: condition,
      });

    if(resInfo>0){
      if(oldImag)
        customFileHelper.customFileUnlink(fs,oldImag);
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
