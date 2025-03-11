import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { v4 as uuidv4 } from "uuid";
import { Sequelize, Op, col } from "sequelize";

/**
 * addCredentialCategory
 * @param req
 * @param res
 */
export const addCredentialCategory = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));

    const searchName = reqBody.category_name;
    // checking for credentialCategory existance
    const credentialCategory = await model.credentialCategory.findOne({
      where: { name: { [Op.like]: `%${searchName}%` } },
    });
    if (credentialCategory)
      throw StatusError.badRequest(res.__("Credential category is already taken"));

    const totalCredential = await model.credentialCategory.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = searchName;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in credential category table
      const isExists = await model.credentialCategory.findOne({
        where: { slug_name: generatedSlug },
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
    let listOrder = (totalCredential ?? 0) + 1;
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

    const insRes = await model.credentialCategory.create(inputDetails);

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
