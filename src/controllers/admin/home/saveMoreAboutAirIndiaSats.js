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
 * saveMoreAboutAirIndiaSats
 * @param req
 * @param res
 */
export const saveMoreAboutAirIndiaSats = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) {
      if (req.files) {
        req.files.map((eachFile) => {
          if (eachFile.file && eachFile.file.path)
            customFileHelper.customFileUnlink(fs, eachFile.file.path);
        });
      }
      throw StatusError.badRequest(res.__("Invalid user id"));
    }
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      if (req.files) {
        req.files.map((eachFile) => {
          if (eachFile.file && eachFile.file.path)
            customFileHelper.customFileUnlink(fs, eachFile.file.path);
        });
      }
      throw StatusError.badRequest(res.__("Invalid user role"));
    }
    const setnId = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    let images = [];

    let condition = {
      key_name: "home.aboutAirIndiaSatsGallery",
    };
    const pageName = "home";
    if (setnId) {
      condition.id = setnId;
      // if(req.file.path)
      //   customFileHelper.customFileUnlink(fs,req.file.path);
      // throw StatusError.badRequest(res.__("Invalid id"));
    }

    // check for settings id existance in table
    const isExists = await model.siteSetting.findOne({
      where: condition,
    });

    if (!isExists && setnId) {
      if (req.files) {
        req.files.map((eachFile) => {
          if (eachFile.file && eachFile.file.path)
            customFileHelper.customFileUnlink(fs, eachFile.file.path);
        });
      }
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    let oldImag = "";
    let inx = 1;
    let oldDataRes = [];
    if (isExists) {
      const oldData = isExists.setting_value ? JSON.parse(isExists.setting_value) : {};
      if (
        oldData &&
        oldData.images &&
        oldData.images.length > 0 &&
        oldData.images[oldData.images.length - 1].id
      ) {
        inx = oldData.images[oldData.images.length - 1].id + 1;
      }
      oldDataRes = oldData.images ?? [];
      // oldData.map((rec)=>{

      // });
      // if(oldData[0].file_path){
      //   oldImag = oldData[0].file_path??"";
      // }
    }
    if (req.files) {
      images = req.files.map((eachFile, i) => {
        const fileDetails = eachFile;
        fileName = fileDetails.filename ? fileDetails.filename : "";
        fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
        return { id: inx + i, file_path: fileLocation };
      });
    }
    if (images && images.length > 0) {
      oldDataRes = oldDataRes.concat(images);
      // oldDataRes.push({
      //   id: inx,
      //   file_path: fileLocation ? fileLocation : "",
      // });
    }
    // add details
    let reqDetails = {
      setting_value: JSON.stringify({
        title: reqBody.title ?? "",
        description: reqBody.description ?? "",
        detail_link: reqBody.detail_link ?? "",
        images: oldDataRes,
      }),
    };
    if (!isExists && !setnId) {
      reqDetails.key_name = "home.aboutAirIndiaSatsGallery";
      reqDetails.created_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.created_by = loginUserId;
      let insRes;
      let sucMess = "success";
      if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
        const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
          `pages.${pageName}.add`,
        ]);
        if (check) {
          insRes = await model.siteSetting.create(reqDetails);
        } else {
          insRes = null;
        }
      } else {
        let inputDetails = reqDetails;
        insRes = await model.tempSiteSetting.create(inputDetails);
        if (insRes && insRes.id > 0) {
          sucMess = "Your addition request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "home_page",
            action_type: "add",
            created_at: inputDetails.created_at,
            created_by: inputDetails.created_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A new home content addition requested`,
              item_id: insRes.id,
              item_description: `A new ${GLOBAL_PARAMS.SITE_CONTENT_KEY[insRes.key_name]} addition requested by publisher`,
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
        if (req.files) {
          req.files.map((eachFile) => {
            if (eachFile.file && eachFile.file.path)
              customFileHelper.customFileUnlink(fs, eachFile.file.path);
          });
        }
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    } else {
      reqDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
      reqDetails.updated_by = loginUserId;
      let updt = 0;
      let sucMess = "success";
      if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
        const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
          `pages.${pageName}.edit`,
        ]);
        if (check) {
          const [upResp] = await model.siteSetting.update(reqDetails, {
            where: condition,
          });
          if (upResp > 0) {
            updt = 1;
          }
        }
      } else {
        const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
          id: setnId,
          request_for: "home_page",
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
          requestDetails.setting_id = setnId;
          requestDetails.setting_name = !isExists.setting_name ? "" : isExists.setting_name;
          requestDetails.key_name = "home.aboutAirIndiaSatsGallery";
          requestDetails.earlier_data = isExists ? JSON.stringify(isExists) : null;
          requestDetails.created_at = requestDetails.updated_at;
          requestDetails.created_by = requestDetails.updated_by;
          const insRes = await model.tempSiteSetting.create(requestDetails);

          if (insRes && insRes.id > 0) {
            sucMess =
              "Your modification request has been save successfully. Please wait for approval!";
            await contentModificationService.addRequest({
              temp_id: insRes.id,
              request_for: "home_page",
              action_type: "edit",
              created_at: requestDetails.updated_at,
              created_by: requestDetails.updated_by,
            });
            await notificationService.generateNotificationForContentApproval(
              {
                created_by: loginUserId,
                notification_type: "content_approval",
                type: "update",
                title: `A home content modification requested`,
                item_id: insRes.id,
                item_description: `A ${GLOBAL_PARAMS.SITE_CONTENT_KEY[insRes.key_name]} modification requested by publisher`,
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
        res.ok({
          message: res.__(sucMess),
        });
      } else {
        if (req.files) {
          req.files.map((eachFile) => {
            if (eachFile.file && eachFile.file.path)
              customFileHelper.customFileUnlink(fs, eachFile.file.path);
          });
        }
        throw StatusError.badRequest(res.__("SomeThingWentWrong"));
      }
    }
  } catch (error) {
    console.log(error);
    if (req.files) {
      req.files.map((eachFile) => {
        if (eachFile.file && eachFile.file.path)
          customFileHelper.customFileUnlink(fs, eachFile.file.path);
      });
    }
    next(error);
  }
};
