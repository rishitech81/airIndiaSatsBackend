import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

/**
 * cmsDelete
 * @param req
 * @param res
 */
export const cmsDelete = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const pageId = reqBody.page_id ? reqBody.page_id : "";
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      throw StatusError.badRequest(res.__("Invalid user role"));
    }

    // check for page id existance in custom pages table
    const getInformations = await model.cmsCustomPage.findOne({
      where: {
        id: pageId,
      },
    });

    if (!getInformations) throw StatusError.badRequest(res.__("Invalid page id or page type"));
    let desRes;
    let sucMess = "success";
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "setting.site_setting.delete",
      ]);
      if (check) {
        desRes = await model.cmsCustomPage.destroy({
          where: { id: pageId },
        });
      } else {
        desRes = 0;
      }
    } else {
      const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
        id: pageId,
        request_for: "pages",
        action_type: "delete",
      });
      if (checkForPendingRequest) {
        throw StatusError.badRequest(
          res.__(
            "A modification request is already in progress. Please wait for the approval response and try again later.",
          ),
        );
      } else {
        const detail = await model.cmsCustomPage.findOne({ where: { id: pageId } });
        detail.custom_page_id = detail.id;
        delete detail.id;
        const insRes = await model.tempCmsCustomPage.create(detail);
        if (insRes && insRes.id > 0) {
          desRes = 1;
          sucMess = "Your delete request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "pages",
            action_type: "delete",
            created_at: detail.created_at,
            created_by: detail.created_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A custom page delete requested`,
              item_id: detail.id,
              item_description: `A custom page "${detail.page_title}" delete requested by publisher`,
              item: detail,
            },
            null,
            ["setting.site_setting.status_change"],
          );
        }
      }
    }
    if (desRes > 0) {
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
