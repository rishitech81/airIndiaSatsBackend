import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

/**
 * addTender
 * @param req
 * @param res
 */
export const addTender = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) {
      if (req.files && req.files.file && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_co && req.files.file_co[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_co[0].path);
      throw StatusError.badRequest(res.__("Invalid user id"));
    }

    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      if (req.files && req.files.file && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_co && req.files.file_co[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_co[0].path);
      throw StatusError.badRequest(res.__("Invalid user role"));
    }
    const totalRecord = await model.tender.max("list_order");
    let listOrder = (totalRecord ?? 0) + 1;

    let fileLocation = "";
    let fileName = "";
    if (req.files && req.files.file && req.files.file[0]) {
      const fileDetails = req.files.file[0];
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    let fileLocationCo = "";
    let fileNameCo = "";
    if (req.files && req.files.file_co && req.files.file_co[0]) {
      const fileDetails = req.files.file_co[0];
      fileNameCo = fileDetails.filename ? fileDetails.filename : "";
      fileLocationCo = fileDetails.destination ? fileDetails.destination + "/" + fileNameCo : "";
    }

    // add details
    const inputDetails = {
      uuid: uuidv4(),
      tender_category_id: reqBody.tender_category_id ?? null,
      name: reqBody.tender_name ?? null,
      tender_no: reqBody.tender_no ?? null,
      description: reqBody.description ?? null,
      start_at: reqBody.start_at
        ? await customDateTimeHelper.changeDateFormat(reqBody.start_at, "YYYY-MM-DD")
        : null,
      end_at: reqBody.end_at
        ? await customDateTimeHelper.changeDateFormat(reqBody.end_at, "YYYY-MM-DD")
        : null,
      attachment: fileLocation,
      corrigendum_tender: reqBody.corrigendum_tender ?? "no",
      corrigendum_start_at:
        !reqBody.corrigendum_start_at || reqBody.corrigendum_start_at == "null"
          ? null
          : await customDateTimeHelper.changeDateFormat(reqBody.corrigendum_start_at, "YYYY-MM-DD"),
      corrigendum_end_at:
        !reqBody.corrigendum_end_at || reqBody.corrigendum_end_at == "null"
          ? null
          : await customDateTimeHelper.changeDateFormat(reqBody.corrigendum_end_at, "YYYY-MM-DD"),
      corrigendum_attachment: fileLocationCo,
      list_order: listOrder,
      tender_status: reqBody.tender_status,
      status: reqBody.status,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: loginUserId,
    };
    let insRes;
    let sucMess = "success";
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "tender.add",
      ]);
      if (check) {
        insRes = await model.tender.create(inputDetails);
      } else {
        insRes = null;
      }
    } else {
      insRes = await model.tempTender.create(inputDetails);
      if (insRes && insRes.id > 0) {
        sucMess = "Your addition request has been save successfully. Please wait for approval!";
        await contentModificationService.addRequest({
          temp_id: insRes.id,
          request_for: "tenders",
          action_type: "add",
          created_at: inputDetails.created_at,
          created_by: inputDetails.created_by,
        });
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "update",
            title: `A new tender addition requested`,
            item_id: insRes.id,
            item_description: `A new tender,  ${inputDetails.name} addition requested by publisher`,
            item: inputDetails,
          },
          null,
          ["tender.status_change"],
        );
      }
    }
    if (insRes && insRes.id > 0) {
      res.ok({
        message: res.__("success"),
      });
    } else {
      if (req.files && req.files.file && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_co && req.files.file_co[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_co[0].path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    if (req.files && req.files.file && req.files.file[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file[0].path);
    if (req.files && req.files.file_co && req.files.file_co[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file_co[0].path);
    next(error);
  }
};
