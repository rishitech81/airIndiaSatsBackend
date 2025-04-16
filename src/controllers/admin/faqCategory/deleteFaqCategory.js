import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

/**
 * deleteFaqCategory
 * @param req
 * @param res
 */
export const deleteFaqCategory = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const faqCategoryId = reqBody.id ? reqBody.id : "";

    const loginUserId = req.userDetails.userId;
    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      throw StatusError.badRequest(res.__("Invalid user role"));
    }

    if (!faqCategoryId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.faqCategory.count({
      where: { id: faqCategoryId },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));
    let desRes;
    let sucMess = "success";
    let isdel = false;
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "setting.faq.delete",
      ]);
      if (check) {
        desRes = await model.faqCategory.destroy({
          where: { id: faqCategoryId },
        });
        isdel = true;
      } else {
        desRes = 0;
      }
    } else {
      const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
        id: faqCategoryId,
        request_for: "faq_categories",
        action_type: "delete",
      });
      if (checkForPendingRequest) {
        throw StatusError.badRequest(
          res.__(
            "A modification request is already in progress. Please wait for the approval response and try again later.",
          ),
        );
      } else {
        const detail = await model.faqCategory.findOne({ where: { id: faqCategoryId } });
        detail.faq_category_id = detail.id;
        delete detail.id;
        const insRes = await model.tempFaqCategory.create(detail);
        if (insRes && insRes.id > 0) {
          desRes = 1;
          sucMess = "Your delete request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "faq_categories",
            action_type: "delete",
            created_at: detail.created_at,
            created_by: detail.created_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A faq category delete requested`,
              item_id: detail.id,
              item_description: `A faq category "${detail.name}" delete requested by publisher`,
              item: detail,
            },
            null,
            ["setting.faq.status_change"],
          );
        }
      }
    }
    if (desRes > 0) {
      if (isdel) {
        await model.faq.destroy({
          where: { faq_category_id: faqCategoryId },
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
