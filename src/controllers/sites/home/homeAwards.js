import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 *get awards for home page details
 * @param req
 * @param res
 * @param next
 */
export const homeAwards = async (req, res, next) => {
  try {
    let getAwards = await model.award.findAll({
      where: {
        status: "active"
      },
      attributes: ["uuid","award_title","slug_name","award_description"],
      order: [["id", "desc"]],
      limit:3
    });
    if(getAwards) {
      res.ok({results:getAwards});
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
