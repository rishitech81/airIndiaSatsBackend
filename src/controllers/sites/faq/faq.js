import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col, Sequelize } from "sequelize";

/**
 *get faq page details
 * @param req
 * @param res
 * @param next
 */
export const faq = async (req, res, next) => {
  try {
    const keyName = "faq.";
    const reqBody = req.query;
    const categoryName = !reqBody.category_name ? "" : reqBody.category_name;
    let getInfo = await model.sitePage.findAll({
      where: {
        page_name: "faq",
        key_name: { [Op.like]: `%${keyName}%` },
        status: "active",
      },
      attributes: ["key_name", "page_value"],
    });
    let data = {};
    if (getInfo && getInfo.length > 0) {
      for (const row of getInfo) {
        let pVa = row.page_value ? JSON.parse(row.page_value) : "";

        if (row.key_name == "faq.banner") {
          if (pVa && pVa.file_path) {
            pVa.file_path = pVa.file_path.replace(`public/uploads/`, `public/`);
          }
        }
        data[row.key_name.replace(keyName, "")] = pVa;
      }
    }
    //faq category section
    const getFaqCategory = await model.faqCategory.findAll({
      where: {
        status: "active",
      },
      attributes: ["id", "uuid", ["name", "category_name"], "slug_name"],
      order: [["id", "asc"]],
    });

    data.faq_category_list = getFaqCategory ?? [];

    //faq
    let faqCon = {
      status: "active",
    };
    if (categoryName) {
      faqCon[Op.and] = [Sequelize.where(Sequelize.col("faqCategory.slug_name"), categoryName)];
    }
    const faqs = await model.faq.findAll({
      where: faqCon,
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
    data.faq_list = faqs ?? [];
    // if (data) {
    //   res.ok(data);
    // } else {
    //   throw StatusError.notFound(res.__("data not found"));
    // }
    res.ok(data);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
