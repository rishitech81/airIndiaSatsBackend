import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import fs from "fs";
import { GLOBAL_PARAMS } from "../../../utils/constants.js";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

/**
 * saveMediaAboutText
 * @param req
 * @param res
 */
export const saveMediaAboutText = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const setId = reqBody.id ? reqBody.id : "";
    const pageName = reqBody.page_name ? reqBody.page_name : "";
    if (!loginUserId) {
      if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
      throw StatusError.badRequest(res.__("Invalid user id"));
    }
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
      throw StatusError.badRequest(res.__("Invalid user role"));
    }
    if (pageName != "awards" && pageName != "news_event") {
      if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
      throw StatusError.badRequest(res.__("Invalid Page"));
    }
    let isFileDeleted = reqBody.is_fdel ? reqBody.is_fdel : "";
    isFileDeleted = isFileDeleted == "" ? "n" : isFileDeleted;

    let isCerFileDeleted = reqBody.is_fdel_1 ? reqBody.is_fdel_1 : "";
    isCerFileDeleted = isCerFileDeleted == "" ? "n" : isCerFileDeleted;

    let fileLocation = "";
    let fileName = "";
    if (req.files && req.files.file && req.files.file.length > 0) {
      const fileDetails = req.files.file[0];
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }
    let fileLocationC = "";
    let fileNameC = "";
    if (req.files && req.files.file_1 && req.files.file_1.length > 0) {
      const fileDetailsC = req.files.file_1[0];
      fileNameC = fileDetailsC.filename ? fileDetailsC.filename : "";
      fileLocationC = fileDetailsC.destination ? fileDetailsC.destination + "/" + fileNameC : "";
    }

    let condition = {
      page_name: pageName,
      key_name: `${pageName}.about_text`,
    };
    if (setId) {
      condition.id = setId;
    }

    // check for settings id existance in table
    const isExists = await model.sitePage.findOne({
      where: condition,
    });

    if (!isExists && setId) {
      if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let oldImag = "";
    let oldImagC = "";
    if (isExists) {
      const oldData = isExists.page_value ? JSON.parse(isExists.page_value) : [];
      if (oldData.file_path) {
        oldImag = oldData.file_path ?? "";
      }
      if (oldData.file_path_1) {
        oldImagC = oldData.file_path_1 ?? "";
      }
    }
    // add details
    let fpath = fileLocation ? fileLocation : oldImag;
    if (isFileDeleted == "y") {
      fpath = "";
    }

    let fpathc = fileLocationC ? fileLocationC : oldImagC;
    if (isCerFileDeleted == "y") {
      fpathc = "";
    }

    let reqDetails = {
      page_value: JSON.stringify({
        heading_txt: reqBody.heading_txt ?? "",
        sub_heading_txt: reqBody.sub_heading_txt ?? "",
        file_path: fpath,
        file_path_1: fpathc,
      }),
    };
    if (!isExists && !setId) {
      reqDetails.page_name = pageName;
      reqDetails.key_name = `${pageName}.about_text`;
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
      let insRes;
      let sucMess = "success";
      if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
        const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
          `pages.${pageName == "awards" ? "award" : pageName}.add`,
        ]);
        if (check) {
          insRes = await model.sitePage.create(reqDetails);
        } else {
          insRes = null;
        }
      } else {
        let inputDetails = reqDetails;
        insRes = await model.tempSitePage.create(inputDetails);
        if (insRes && insRes.id > 0) {
          sucMess = "Your addition request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "page_content",
            action_type: "add",
            created_at: inputDetails.created_at,
            created_by: inputDetails.created_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A new page content addition requested`,
              item_id: insRes.id,
              item_description: `A new ${GLOBAL_PARAMS.PAGE_CONTENT_KEY[insRes.key_name]} addition requested by publisher`,
              item: inputDetails,
            },
            null,
            [`pages.${pageName}.status_change`],
          );
        }
      }
      if (insRes && insRes.id > 0) {
        res.ok({
          message: res.__(sucMess),
        });
      } else {
        if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
          customFileHelper.customFileUnlink(fs, req.files.file[0].path);
        if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
          customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
      let updt = 0;
      let sucMess = "success";
      if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
        const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
          `pages.${pageName == "awards" ? "award" : pageName}.edit`,
        ]);
        if (check) {
          const [upResp] = await model.sitePage.update(reqDetails, {
            where: condition,
          });
          if (upResp > 0) {
            updt = 1;
          }
        }
      } else {
        const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
          id: setId,
          request_for: "page_content",
          action_type: "edit",
        });
        if (checkForPendingRequest) {
          throw StatusError.badRequest(
            res.__(
              "A modification request is already in progress. Please wait for the approval response and try again later.",
            ),
          );
        } else {
          let requestDetails = reqDetails;
          requestDetails.site_page_id = setId;
          requestDetails.page_name = pageName;
          requestDetails.key_name = `${pageName}.about_text`;
          requestDetails.earlier_data = isExists ? JSON.stringify(isExists) : null;
          requestDetails.created_at = requestDetails.updated_at;
          requestDetails.created_by = requestDetails.updated_by;
          const insRes = await model.tempSitePage.create(requestDetails);
          if (insRes && insRes.id > 0) {
            sucMess =
              "Your modification request has been save successfully. Please wait for approval!";
            await contentModificationService.addRequest({
              temp_id: insRes.id,
              request_for: "page_content",
              action_type: "edit",
              created_at: requestDetails.updated_at,
              created_by: requestDetails.updated_by,
            });
            await notificationService.generateNotificationForContentApproval(
              {
                created_by: loginUserId,
                notification_type: "content_approval",
                type: "update",
                title: `A page content modification requested`,
                item_id: insRes.id,
                item_description: `A ${GLOBAL_PARAMS.PAGE_CONTENT_KEY[insRes.key_name]} modification requested by publisher`,
                item: insRes,
              },
              null,
              [`pages.${pageName}.status_change`],
            );
            updt = 1;
          }
        }
      }
      if (updt > 0) {
        // if (
        //   ((req.files && req.files.file && req.files.file[0] && req.files.file[0].path) ||
        //     isFileDeleted == "y") &&
        //   oldImag
        // )
        //   customFileHelper.customFileUnlink(fs, oldImag);
        // if (
        //   ((req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path) ||
        //     isCerFileDeleted == "y") &&
        //   oldImagC
        // )
        //   customFileHelper.customFileUnlink(fs, oldImagC);
        res.ok({
          message: res.__(sucMess),
        });
      } else {
        if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
          customFileHelper.customFileUnlink(fs, req.files.file[0].path);
        if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
          customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    }
  } catch (error) {
    console.log(error);
    if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file[0].path);
    if (req.files && req.files.file_1 && req.files.file_1[0] && req.files.file_1[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file_1[0].path);
    next(error);
  }
};
