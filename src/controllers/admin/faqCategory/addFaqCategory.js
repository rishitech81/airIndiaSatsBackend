import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { v4 as uuidv4 } from "uuid";
import { Sequelize, Op, col } from "sequelize";

/**
 * addFaqCategory
 * @param req
 * @param res
 */
export const addFaqCategory = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));
    
    const searchName = reqBody.category_name;
   // checking for faqCategory existance
    const faqCategory = await model.faqCategory.findOne({ where: { name: { [Op.like]: `%${searchName}%` } } });
    if (faqCategory) throw StatusError.badRequest(res.__("Faq category is already taken"));

    const totalFaqs = await model.faqCategory.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = searchName;
    let regenarate = false;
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
    let listOrder = (totalFaqs??0)+1;
    // add details
    const inputDetails = {
      uuid: uuidv4(),
      name: searchName,
      slug_name: slugName,
      list_order: listOrder,
      status: reqBody.status,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: loginUserId,
    };

    const insRes = await model.faqCategory.create(inputDetails);

    if (insRes && insRes.id > 0) {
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
