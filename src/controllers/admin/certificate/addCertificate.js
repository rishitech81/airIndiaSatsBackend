import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { v4 as uuidv4 } from "uuid";
import { Op } from "sequelize";

/**
 * addCertificate
 * @param req
 * @param res
 */
export const addCertificate = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));

    const searchName = reqBody.certificate_name;
    // checking for Certificate existance
    const certificate = await model.certificate.findOne({
      where: { name: { [Op.like]: `%${searchName}%` } },
    });
    if (certificate) throw StatusError.badRequest(res.__("Certificate is already taken"));

    const totalRe = await model.certificate.max("list_order");

    let listOrder = (totalRe ?? 0) + 1;
    // add details
    const inputDetails = {
      uuid: uuidv4(),
      name: searchName,
      description: null,
      issue_date: null,
      file_path: null,
      list_order: listOrder,
      status: reqBody.status,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: loginUserId,
    };

    const insRes = await model.certificate.create(inputDetails);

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
