import model from "../../../models/index.js";

/**
 * countryList
 * @param req
 * @param res
 */
export const countryList = async (req, res, next) => {
  try {
    const list = await model.country.findAll({
      attributes: ["id",["code","country_code"],"country_name"],
      where: { status: "active"},
      order: [['country_name','asc']]
    });
    res.ok({
      results: list,
    });
  } catch (error) {
    next(error);
  }
};
