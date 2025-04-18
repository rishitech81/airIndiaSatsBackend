import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

/**
 * editInquiry
 * @param req
 * @param res
 */
export const editInquiry = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : "";
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      throw StatusError.badRequest(res.__("Invalid user role"));
    }
    // check for id existance in table
    const isExists = await model.contactUs.findOne({
      //attributes: ["id"],
      where: {
        id: id,
      },
    });
    if (!isExists) {
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let requestDetails = {
      remarks: reqBody.remark ?? null,
      has_read: reqBody.has_read,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    let updt = 0;
    let sucMess = "success";
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "enquiry.edit",
      ]);
      if (check) {
        // requestDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
        //requestDetails.updated_by = loginUserId;
        const [upResp] = await model.contactUs.update(requestDetails, {
          where: { id: id },
        });
        if (upResp > 0) {
          updt = 1;
        }
      }
    } else {
      const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
        id: id,
        request_for: "enquiry",
        action_type: "edit",
      });
      if (checkForPendingRequest) {
        if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
        throw StatusError.badRequest(
          res.__(
            "A modification request is already in progress. Please wait for the approval response and try again later.",
          ),
        );
      } else {
        requestDetails.contact_us_id = id;
        requestDetails.earlier_data = isExists ? JSON.stringify(isExists) : null;
        requestDetails.created_at = requestDetails.updated_at;
        requestDetails.created_by = requestDetails.updated_by;
        requestDetails.name = isExists?.dataValues?.name;
        requestDetails.email = isExists?.dataValues?.email;
        requestDetails.company_name = isExists?.dataValues?.company_name;
        requestDetails.country_id = isExists?.dataValues?.country_id;
        requestDetails.purpose_type_id = isExists?.dataValues?.purpose_type_id;
        requestDetails.message = isExists?.dataValues?.message;
        requestDetails.site_language = isExists?.dataValues?.site_language;

        const insRes = await model.tempContactUs.create(requestDetails);
        if (insRes && insRes.id > 0) {
          sucMess =
            "Your modification request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "enquiry",
            action_type: "edit",
            created_at: requestDetails.updated_at,
            created_by: requestDetails.updated_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A enquiry modification requested`,
              item_id: insRes.id,
              item_description: `A enquiry "${insRes.name}" modification requested by publisher`,
              item: insRes,
            },
            null,
            ["enquiry.status_change"],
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
