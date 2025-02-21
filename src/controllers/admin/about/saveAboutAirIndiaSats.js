import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * saveAboutAirIndiaSats
 * @param req
 * @param res
 */
export const saveAboutAirIndiaSats = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    let condition = {
      key_name: "home.aboutAirIndiaSats",
    };
    if (setId) {
      condition.id = setId;
    }

    // check for settings id existance in table
    const isExists = await model.siteSetting.findOne({
      where: condition,
    });

    if (!isExists && setId) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    // add details
    let reqDetails = {
      setting_value: JSON.stringify({
        heading_text_1: reqBody.heading_text_1 ?? "",
        heading_text_2: reqBody.heading_text_2 ?? "",
        description: reqBody.description ?? "",
        list: {
          gse_fleet: {
            label_count: reqBody.gse_fleet_label_val ?? "",
            label_name: reqBody.gse_fleet_label_name ?? "",
          },
          tons_of_cargo: {
            label_count: reqBody.tons_of_cargo_label_val ?? "",
            label_name: reqBody.tons_of_cargo_label_name ?? "",
          },
          employees: {
            label_count: reqBody.employees_label_val ?? "",
            label_name: reqBody.employees_label_name ?? "",
          },
        },
      }),
    };
    if (!isExists && !setId) {
      reqDetails.key_name = "home.aboutAirIndiaSats";
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
      const resInfo = await model.siteSetting.create(reqDetails);
      if (resInfo && resInfo.id > 0) {
        res.ok({
          message: res.__("success"),
        });
      } else {
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
      const [resInfo] = await model.siteSetting.update(reqDetails, {
        where: condition,
      });
      if (resInfo > 0) {
        res.ok({
          message: res.__("success"),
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
