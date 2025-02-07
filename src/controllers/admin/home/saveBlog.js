import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper} from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * saveBlog
 * @param req
 * @param res
 */
export const saveBlog = async (req, res, next) => {
  try {
      const reqBody = req.body;
      const loginUserId = req.userDetails.userId;
      const setId = reqBody.id ? reqBody.id : "";      
      let condition =  {
        key_name: 'home.blog'
      };
      let conditionA =  {
        key_name: 'home.blog'
      };
      if(setId) {
        condition.id = setId;
      }
      
      // check for settings id existance in table
      const isExists = await model.siteSetting.findOne({
        where: condition,
      });
      if(reqBody.blogs){
        const isExistsA = await model.blog.count({
          where: { status:"active", id: { [Op.in]: reqBody.blogs }}
        });
        if(isExistsA!=reqBody.blogs.length){
          throw StatusError.badRequest(res.__("Invalid Blogs"));
        }
      }

      if (!isExists && setId) {
        throw StatusError.badRequest(res.__("Invalid id"));
      }
      
      // add details
      let reqDetails = {
        setting_value: JSON.stringify(tificate: reqBody.certificate??""}),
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
