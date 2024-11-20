import model from "../../../models/index.js";
import { Sequelize, Op, col } from "sequelize";
import { StatusError } from "../../../config/index.js";

/**
 * settingDetails
 * @param req
 * @param res
 */
export const settingDetails = async (req, res, next) => {
  try {
    let resultData = {};
    const condition = { status: { [Op.ne]: "deleted" } };

    resultData = await model.siteSetting.findOne({
      attributes: [
        "site_name",
        "site_email",
        "site_mobile",
        "site_logo",
        "site_address",
        "mission",
        "vission",
        "gse_fleet_count",
        "tons_of_cargo_count",
        "employees_count",
      ],
      where: condition,
    });

    res.ok({
      message: res.__("success"),
      data: resultData ? resultData : {},
    });
  } catch (error) {
    next(error);
  }
};
