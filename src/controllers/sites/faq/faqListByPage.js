import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col, Sequelize } from "sequelize";

/**
 *get faq list by page for inner page details
 * @param req
 * @param res
 * @param next
 */
export const faqListByPage = async (req, res, next) => {
  try {
    const reqBody = req.query;
    const page = !reqBody.page_name ? "general" : reqBody.page_name;
    const faqs = await model.faq.findAll({
      where: {
        status: "active",
        [Op.and]: [Sequelize.where(Sequelize.col("faqCategory.slug_name"), page)],
      },
      include: [
        {
          model: model.faqCategory,
          attributes: [],
          required: true,
        },
      ],
      attributes: [
        "id",
        "uuid",
        "faq_category_id",
        [col("faqCategory.slug_name"), "category_slug_name"],
        "question",
        "answer",
      ],
      order: [["id", "asc"]],
    });
    // if (faqs && faqs.length > 0) {
    //   res.ok({ results: faqs });
    // } else {
    //   throw StatusError.notFound(res.__("data not found"));
    // }
    res.ok({ results: faqs });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
