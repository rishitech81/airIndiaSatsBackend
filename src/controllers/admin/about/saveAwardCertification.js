import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper} from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * saveAwardCertification
 * @param req
 * @param res
 */
export const saveAwardCertification = async (req, res, next) => {
  try {
      const reqBody = req.body;
      const loginUserId = req.userDetails.userId;
      const setId = reqBody.id ? reqBody.id : "";      
      let condition =  {
        key_name: 'home.page.awards_certificates'
      };
      let conditionA =  {
        key_name: 'home.award'
      };
      if(setId) {
        condition.id = setId;
      }
      
      // check for settings id existance in table
      const isExists = await model.siteSetting.findOne({
        where: condition,
      });
      if(reqBody.awards){
        const isExistsA = await model.award.count({
          where: { status:"active", id: { [Op.in]: reqBody.awards }}
        });
        if(isExistsA!=reqBody.awards.length){
          throw StatusError.badRequest(res.__("Invalid Awards"));
        }
      }

      if (!isExists && setId) {
        throw StatusError.badRequest(res.__("Invalid id"));
      }
      
      // add details
      let reqDetails = {
        setting_value: JSON.stringify({heading_text_1: reqBody.heading_text_1??"", heading_text_2: reqBody.heading_text_2??"",certificate: reqBody.certificate??""}),
      };
      if (!isExists && !setId) {
        reqDetails.key_name ='home.page.awards_certificates';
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
      // check for settings id existance in table
      const isExistsA = await model.siteSetting.findOne({
        where: conditionA,
      });
      if(isExistsA){
        let reqDetailsA = {
          setting_value: reqBody.awards?JSON.stringify(reqBody.awards):null,
        };
        reqDetailsA.updated_at= await customDateTimeHelper.getCurrentDateTime();
        reqDetailsA.updated_by= loginUserId;
        
        const [resInfoA] = await model.siteSetting.update(reqDetailsA, {
          where: conditionA,
        });
      }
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
