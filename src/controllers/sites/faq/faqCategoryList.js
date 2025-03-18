import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 *get faqCategory for faq page details
 * @param req
 * @param res
 * @param next
 */
export const faqCategoryList = async (req, res, next) => {
  try {
    let faqCategoryList = await model.faqCategory.findAll({
      where: {
        status: "active",
      },
      attributes: ["id", "uuid", ["name", "category_name"], "slug_name"],
      order: [["id", "asc"]],
    });
    // if (faqCategoryList && faqCategoryList.length > 0) {
    //   res.ok({ results: faqCategoryList });
    // } else {
    //   throw StatusError.notFound(res.__("data not found"));
    // }
    res.ok({ results: faqCategoryList });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
