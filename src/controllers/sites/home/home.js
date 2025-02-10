import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";

/**
 *get home page details
 * @param req
 * @param res
 * @param next
 */
export const home = async (req, res, next) => {
  try {
    const keyName = 'home.page.';
    let getInfo = await model.siteSetting.findAll({
      where: {
        key_name: { [Op.like]: `%${keyName}%` },
        status: "active"
      },
      attributes: ["key_name","setting_value"],
    });
    let data = {};
    if (getInfo && getInfo.length > 0) {
        for(const row of getInfo){ 
          let pVa = row.setting_value?JSON.parse(row.setting_value):"";
          if(row.key_name=='home.page.landing_info'){
            if(pVa && pVa.length>0){
              pVa = pVa.map((record)=>{
                //console.log(record);
                record.file_path = record.file_path.replace(`public/uploads/`,`${envs.apiBaseUrl}api/v1/public/`);
                return record;
              });
              //pVa[0].file_path = pVa[0].file_path.replace(`public/uploads/`,`${envs.apiBaseUrl}api/v1/public/`);
            }
            //data[row.key_name.replace(keyName,'')] = pVa;
          } 
          if(row.key_name=='home.page.sat_offer'){
            if(pVa && pVa.length>0){
              pVa.file_path = pVa.file_path.replace(`public/uploads/`,`${envs.apiBaseUrl}api/v1/public/`);
            }
            //data[row.key_name.replace(keyName,'')] = pVa;
          } 
          if(row.key_name=='home.page.transport_solutions'){
            if(pVa && pVa.length>0){
              pVa.file_path = pVa.file_path.replace(`public/uploads/`,`${envs.apiBaseUrl}api/v1/public/`);
            }
            //data[row.key_name.replace(keyName,'')] = pVa;
          } 
          data[row.key_name.replace(keyName,'')] = pVa;
        }
      }
    if (data) {
      res.ok(data);
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
