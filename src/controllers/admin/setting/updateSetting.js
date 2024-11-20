import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper } from "../../../helpers/index.js";
import { StatusError, StatusSuccess } from "../../../config/index.js";
import { Op } from "sequelize";
import { v4 as uuidv4 } from "uuid";

/**
 * updateSetting
 * @param req
 * @param res
 */
export const updateSetting = async (req, res, next) => {
  try {
    const { site_name, site_email, ...otherFields } = req.body;

    let settingDetails = {
      site_name,
      site_email,
      ...otherFields,
    };

    // Update existing record
    const isExistsSiteSetting = await model.siteSetting.findOne();

    // if (req.file) {
    //   const fileDetails = req.file;
    //   fileLocation = fileDetails.location ? fileDetails.location : "";
    // }

    if (isExistsSiteSetting) {
      settingDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      settingDetails.updated_by = req.userDetails.userId;
      const settingInformation = await model.siteSetting.update(settingDetails, {
        where: { id: isExistsSiteSetting.dataValues.id },
        returning: true,
      });

      if (settingInformation && settingInformation.length > 0) {
        res.ok({
          message: res.__("success"),
          data: settingInformation[0],
        });
      } else {
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    } else {
      // Create new record
      settingDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      settingDetails.created_by = req.userDetails.userId;
      const newSettingInformation = await model.siteSetting.create(settingDetails);

      if (newSettingInformation && newSettingInformation.id > 0) {
        res.ok({
          message: res.__("success"),
          data: newSettingInformation,
        });
      } else {
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    }
  } catch (error) {
    console.log(error);

    next(error);
  }
};
