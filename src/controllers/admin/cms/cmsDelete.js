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
    const pageType = reqBody.page_type ? reqBody.page_type : ""; // allowed values privacy-policy/terms-of-service/about-us
    const pageId = reqBody.page_id ? reqBody.page_id : "";
    //const language = req.accept_language??"en";
    const language = "en";
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      throw StatusError.badRequest(res.__("Invalid user role"));
    }
    // check for page id existance in custom pages table
    const getInformations = await model.cmsPage.findOne({
      attributes: ["id", "slug", "type", "status"],
      where: {
        id: pageId,
        slug: pageType,
        type: "default",
        site_language: language,
      },
    });

    if (!getInformations) throw StatusError.badRequest(res.__("Invalid page id or page type"));
    let desRes;
    let sucMess = "success";
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "setting.static_page.delete",
      ]);
      if (check) {
        desRes = await model.cmsPage.destroy({
          where: { id: pageId },
        });
      } else {
        desRes = 0;
      }
    } else {
      const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
        id: pageId,
        request_for: "custom_pages",
        action_type: "delete",
      });
      if (checkForPendingRequest) {
        throw StatusError.badRequest(
          res.__(
            "A modification request is already in progress. Please wait for the approval response and try again later.",
          ),
        );
      } else {
        const detail = await model.cmsPage.findOne({ where: { id: pageId } });
        detail.cms_id = detail.id;
        delete detail.id;
        const insRes = await model.tempCmsPage.create(detail);
        if (insRes && insRes.id > 0) {
          desRes = 1;
          sucMess = "Your delete request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "custom_pages",
            action_type: "delete",
            created_at: detail.created_at,
            created_by: detail.created_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A CMS delete requested`,
              item_id: detail.id,
              item_description: `A "${detail.title}" delete requested by publisher`,
              item: detail,
            },
            null,
            ["setting.static_page.status_change"],
          );
        }
      }
    }
    res.ok({
      message: res.__(sucMess),
    });
  } catch (error) {
    next(error);
  }
};
