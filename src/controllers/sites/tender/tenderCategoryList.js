import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get  tender category list
 * @param req
 * @param res
 * @param next
 */
export const tenderCategoryList = async (req, res, next) => {
  try {
    let tenderCategoryList = await model.tenderCategory.findAll({
      where: {
        status: "active",
      },
      attributes: ["id", "uuid", "name"],
    });

    res.ok({ results: tenderCategoryList });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
