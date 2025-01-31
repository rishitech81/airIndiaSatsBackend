import model from "../../../models/index.js";

/**
 * contactPurposeList
 * @param req
 * @param res
 */
export const contactPurposeList = async (req, res, next) => {
  try {
    const list = await model.contactPurpose.findAll({
      attributes: ["id","uuid",["name","purpose_name"]],
      where: { status: "active"},
      order: [['name','asc']]
    });
    res.ok({
      results: list,
    });
  } catch (error) {
    next(error);
  }
};
