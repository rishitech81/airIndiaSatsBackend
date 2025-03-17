import model from "../../../models/index.js";
import { Sequelize } from "sequelize";

/**
 *get  job experience list
 * @param req
 * @param res
 * @param next
 */
export const experienceLevelList = async (req, res, next) => {
  try {
    const levelList = await model.job.findAll({
      where: {
        status: "active",
        job_status: "open",
      },
      attributes: [[Sequelize.fn("DISTINCT", Sequelize.col("experience_level")), "name"]],
      group: ["experience_level"],
    });

    res.ok({ results: levelList });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
