import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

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

    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      throw StatusError.badRequest(res.__("Invalid user role"));
    }

    if (!credentialCategoryId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.credentialCategory.count({
      where: { id: credentialCategoryId },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));
    let desRes;
    let sucMess = "success";
    let cheap = false;
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "credential.delete",
      ]);
      if (check) {
        desRes = await model.credentialCategory.destroy({
          where: { id: credentialCategoryId },
        });
        cheap = true;
      } else {
        desRes = 0;
      }
    } else {
      const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
        id: credentialCategoryId,
        request_for: "credential_categories",
        action_type: "delete",
      });
      if (checkForPendingRequest) {
        throw StatusError.badRequest(
          res.__(
            "A modification request is already in progress. Please wait for the approval response and try again later.",
          ),
        );
      } else {
        const detail = await model.credentialCategory.findOne({
          where: { id: credentialCategoryId },
        });
        detail.credential_category_id = detail.id;
        delete detail.id;
        const insRes = await model.tempCredentialCategory.create(detail);
        if (insRes && insRes.id > 0) {
          desRes = 1;
          sucMess = "Your delete request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "credential_categories",
            action_type: "delete",
            created_at: detail.created_at,
            created_by: detail.created_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A credential category delete requested`,
              item_id: detail.id,
              item_description: `A credential category "${detail.name}" delete requested by publisher`,
              item: detail,
            },
            null,
            ["credential.status_change"],
          );
        }
      }
    }

    if (desRes > 0) {
      if (cheap) {
        await model.credential.destroy({
          where: { credential_category_id: credentialCategoryId },
        });
      }
      res.ok({
        message: res.__(sucMess),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
