import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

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

    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      throw StatusError.badRequest(res.__("Invalid user role"));
    }

    if (!id) throw StatusError.badRequest(res.__("Invalid id"));

    // check for certificate id existance in table
    const isExists = await model.certificate.findOne({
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
    let requestDetails = {
      name: searchName,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    let updt = 0;
    let sucMess = "success";
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "credential.edit",
      ]);
      if (check) {
        requestDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
        requestDetails.updated_by = loginUserId;
        const [upResp] = await model.certificate.update(requestDetails, {
          where: { id: id },
        });
        if (upResp > 0) {
          updt = 1;
        }
      }
    } else {
      const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
        id: id,
        request_for: "certificates",
        action_type: "edit",
      });
      if (checkForPendingRequest) {
        throw StatusError.badRequest(
          res.__(
            "A modification request is already in progress. Please wait for the approval response and try again later.",
          ),
        );
      } else {
        requestDetails.certificate_id = id;
        requestDetails.earlier_data = isExists ? JSON.stringify(isExists) : null;
        requestDetails.uuid = isExists.uuid;
        requestDetails.list_order = isExists.list_order;
        requestDetails.created_at = requestDetails.updated_at;
        requestDetails.created_by = requestDetails.updated_by;
        const insRes = await model.tempCertificate.create(requestDetails);

        if (insRes && insRes.id > 0) {
          sucMess =
            "Your modification request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "certificates",
            action_type: "edit",
            created_at: requestDetails.updated_at,
            created_by: requestDetails.updated_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A credential certificate modification requested`,
              item_id: insRes.id,
              item_description: `A credential certificate, ${insRes.name} modification requested by publisher`,
              item: insRes,
            },
            null,
            ["credential.status_change"],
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
