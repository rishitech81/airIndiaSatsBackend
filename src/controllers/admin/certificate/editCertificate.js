import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";

/**
 * editCertificate
 * @param req
 * @param res
 */
export const editCertificate = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : "";

    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));

    if (!id) throw StatusError.badRequest(res.__("Invalid id"));

    // check for certificate id existance in table
    const isExists = await model.certificate.findOne({
      attributes: ["id", "name", "created_by"],
      where: {
        id: id,
      },
    });

    if (!isExists) throw StatusError.badRequest(res.__("Invalid id"));

    const searchName = reqBody.certificate_name;
    // checking for certificate existance
    const certificate = await model.certificate.findOne({
      where: { name: { [Op.like]: `%${searchName}%` }, id: { [Op.ne]: id } },
    });
    if (certificate) throw StatusError.badRequest(res.__("Certificate is already taken"));

    // edit details
    let reqDetails = {
      name: searchName,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [resUp] = await model.certificate.update(reqDetails, {
      where: { id: id },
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
