import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

/**
 * editFaq
 * @param req
 * @param res
 */
export const editFaq = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const faqId = reqBody.id ? reqBody.id : "";

    if (!loginUserId) throw StatusError.badRequest(res.__("Invalid user id"));
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      throw StatusError.badRequest(res.__("Invalid user role"));
    }
    if (!faqId) throw StatusError.badRequest(res.__("Invalid id"));

    // checking for faqCategory existance
    const faqCategory = await model.faqCategory.findOne({
      where: { id: reqBody.category_id, status: "active" },
    });
    if (!faqCategory) throw StatusError.badRequest(res.__("Faq category is not valid"));
    const includeQuery = [
      {
        model: model.faqCategory,
        required: true,
      },
    ];
    // check for faq id existance in table
    const isExists = await model.faq.findOne({
      //attributes: ["id", "created_by"],
      where: {
        id: faqId,
      },
      include: includeQuery,
    });

    if (!isExists) throw StatusError.badRequest(res.__("Invalid id"));
    if (isExists && isExists.dataValues && isExists.dataValues.faqCategory) {
      isExists.dataValues.category_name = isExists.dataValues.faqCategory.name;
    }
    delete isExists.dataValues.faqCategory;
    // edit details
    let requestDetails = {
      faq_category_id: reqBody.category_id,
      question: reqBody.question ?? null,
      answer: reqBody.answer ?? null,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    let updt = 0;
    let sucMess = "success";
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "setting.faq.edit",
      ]);
      if (check) {
        requestDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
        requestDetails.updated_by = loginUserId;
        const [upResp] = await model.faq.update(requestDetails, {
          where: { id: faqId },
        });
        if (upResp > 0) {
          updt = 1;
        }
      }
    } else {
      const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
        id: faqId,
        request_for: "faqs",
        action_type: "edit",
      });
      if (checkForPendingRequest) {
        throw StatusError.badRequest(
          res.__(
            "A modification request is already in progress. Please wait for the approval response and try again later.",
          ),
        );
      } else {
        requestDetails.faq_id = faqId;
        requestDetails.earlier_data = isExists ? JSON.stringify(isExists) : null;
        requestDetails.uuid = isExists.uuid;
        requestDetails.list_order = isExists.list_order;
        requestDetails.created_at = requestDetails.updated_at;
        requestDetails.created_by = requestDetails.updated_by;
        const insRes = await model.tempFaq.create(requestDetails);

        if (insRes && insRes.id > 0) {
          sucMess =
            "Your modification request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "faqs",
            action_type: "edit",
            created_at: requestDetails.updated_at,
            created_by: requestDetails.updated_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A faq modification requested`,
              item_id: insRes.id,
              item_description: `A faq,${insRes.question} modification requested by publisher`,
              item: insRes,
            },
            null,
            ["setting.faq.status_change"],
          );
          updt = 1;
        }
      }
    }
    if (updt > 0) {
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
