import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * deleteCredentialCategory
 * @param req
 * @param res
 */
export const deleteCredentialCategory = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const credentialCategoryId = reqBody.id ? reqBody.id : "";

    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));

    if (!credentialCategoryId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.credentialCategory.count({
      where: { id: credentialCategoryId },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));

    const desRes = await model.credentialCategory.destroy({
      where: { id: credentialCategoryId },
    });

    if (desRes > 0) {
      await model.credential.destroy({
        where: { credential_category_id: credentialCategoryId },
      });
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
