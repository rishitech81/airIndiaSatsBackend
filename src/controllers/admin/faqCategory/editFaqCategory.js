import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Sequelize, Op, col } from "sequelize";

/**
 * editFaqCategory
 * @param req
 * @param res
 */
export const editFaqCategory = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const faqCategoryId = reqBody.id ? reqBody.id : "";
    
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));
 
    if (!faqCategoryId) throw StatusError.badRequest(res.__("Invalid id"));
    
    // check for faq id existance in table
    const isExists = await model.faqCategory.findOne({
      attributes: ["id","slug_name","name","created_by"],
      where: {
        id: faqCategoryId,
      },
    });

    if (!isExists) throw StatusError.badRequest(res.__("Invalid id"));

    const searchName = reqBody.category_name;
    // checking for faqCategory existance
    const faqCategory = await model.faqCategory.findOne({ where: { name: { [Op.like]: `%${searchName}%` }, id: {[Op.ne]: faqCategoryId} } });
    if (faqCategory) throw StatusError.badRequest(res.__("Faq category is already taken"));

    const whl = true;
    let slugName = "";
    let rslug = searchName;
    let regenarate = false;
    if(isExists.name!=rslug){
      while (whl) {
        const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
        // check for slug name existance in tag category table
        const isExists = await model.faqCategory.findOne({
          where: {slug_name: generatedSlug },
          attributes: ["id", "slug_name"],
        });
        if (!isExists) {
          regenarate = false;
          slugName = generatedSlug;
          break;
        } else {
          regenarate = true;
          rslug = generatedSlug;
        }
      }
    } else {
      slugName = isExists.slug_name;
    }

    // edit details
    let reqDetails = {
      name: searchName,
      slug_name: slugName,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [resUp] = await model.faqCategory.update(reqDetails, {
      where: { id: faqCategoryId },
    });

    if (resUp > 0) {
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
