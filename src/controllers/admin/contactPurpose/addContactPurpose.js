import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { v4 as uuidv4 } from "uuid";
import { Op } from "sequelize";

/**
 * addContactPurpose
 * @param req
 * @param res
 */
export const addContactPurpose = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));

    const searchName = reqBody.name;
    // checking for faqCategory existance
    const purpose = await model.contactPurpose.findOne({
      where: { name: { [Op.like]: `%${searchName}%` } },
    });
    if (purpose) throw StatusError.badRequest(res.__("Purpose name is already taken"));

    const totalR = await model.contactPurpose.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = searchName;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.contactPurpose.findOne({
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
    let listOrder = (totalR ?? 0) + 1;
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

    const insRes = await model.contactPurpose.create(inputDetails);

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
