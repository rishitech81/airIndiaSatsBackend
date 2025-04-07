import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import fs from "fs";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

/**
 * editAward
 * @param req
 * @param res
 */
export const editAward = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const awardId = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid user role"));
    }

    if (!awardId) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    // check for award id existance in table
    const isExistsRecord = await model.award.findOne({
      //attributes: ["id", "award_title", "slug_name", "created_by"],
      where: {
        id: awardId,
      },
      include: [
        {
          model: model.awardImage,
          required: false,
        },
      ],
    });

    if (!isExistsRecord) {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }

    const whl = true;
    let slugName = "";
    let rslug = reqBody.title;
    let regenarate = false;
    if (isExistsRecord.award_title != rslug) {
      while (whl) {
        const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
        // check for slug name existance in award table
        const isExists = await model.award.findOne({
          where: { slug_name: generatedSlug },
          attributes: ["id", "slug_name"],
        });
        if (!isExists) {
          regenarate = false;
          slugName = generatedSlug;
          break;
        } else {
          regenarate = true;
          rslug = generatedSlug;
        }
      }
    } else {
      slugName = isExistsRecord.slug_name;
    }

    // add details
    let requestDetails = {
      award_title: reqBody.title,
      award_description: reqBody.description ?? null,
      slug_name: slugName,
      website_link: !reqBody.website_link ? null : reqBody.website_link,
      status: reqBody.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    let updt = 0;
    let sucMess = "success";
    let adi = false;
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "award.edit",
      ]);
      if (check) {
        requestDetails.updated_at = await customDateTimeHelper.getCurrentDateTime();
        requestDetails.updated_by = loginUserId;
        const [upResp] = await model.award.update(requestDetails, {
          where: { id: awardId },
        });
        if (upResp > 0) {
          updt = 1;
        }
        adi = true;
      }
    } else {
      const checkForPendingRequest = await contentModificationService.checkForPendingRequest({
        id: awardId,
        request_for: "awards",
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
        if (fileName) {
          const liOrder = await model.awardImage.max("list_order", {
            where: {
              award_id: awardId,
            },
          });
          const uploadImage = {
            award_id: awardId,
            file_name: fileName,
            file_path: fileLocation,
            list_order: (liOrder ?? 0) + 1,
            created_by: loginUserId,
            created_at: await customDateTimeHelper.getCurrentDateTime(),
          };
          requestDetails.award_image = JSON.stringify(uploadImage);
        } else {
          const uploadImage = await model.awardImage.findOne({
            where: {
              award_id: awardId,
            },
          });
          requestDetails.award_image = JSON.stringify(uploadImage);
        }
        requestDetails.award_id = awardId;
        requestDetails.earlier_data = isExistsRecord ? JSON.stringify(isExistsRecord) : null;
        requestDetails.uuid = isExistsRecord.uuid;
        requestDetails.list_order = isExistsRecord.list_order;
        requestDetails.created_at = requestDetails.updated_at;
        requestDetails.created_by = requestDetails.updated_by;
        const insRes = await model.tempAward.create(requestDetails);

        if (insRes && insRes.id > 0) {
          sucMess =
            "Your modification request has been save successfully. Please wait for approval!";
          await contentModificationService.addRequest({
            temp_id: insRes.id,
            request_for: "awards",
            action_type: "edit",
            created_at: requestDetails.updated_at,
            created_by: requestDetails.updated_by,
          });
          await notificationService.generateNotificationForContentApproval(
            {
              created_by: loginUserId,
              notification_type: "content_approval",
              type: "update",
              title: `A award modification requested`,
              item_id: insRes.id,
              item_description: `A award "${insRes.award_title}" modification requested by publisher`,
              item: insRes,
            },
            null,
            ["award.status_change"],
          );
          updt = 1;
        }
      }
    }

    if (updt > 0) {
      if (fileName && adi) {
        const oldImage = await model.awardImage.findOne({
          attributes: ["id", "created_by"],
          where: { award_id: awardId },
        });
        const liOrder = await model.awardImage.max("list_order", {
          where: {
            award_id: awardId,
          },
        });
        const uploadImage = {
          award_id: awardId,
          file_name: fileName,
          file_path: fileLocation,
          list_order: (liOrder ?? 0) + 1,
          created_by: loginUserId,
          created_at: await customDateTimeHelper.getCurrentDateTime(),
        };
        const newImg = await model.awardImage.create(uploadImage);
        if (newImg && newImg.id > 0 && oldImage && oldImage.id > 0) {
          const desRes = await model.awardImage.destroy({
            where: { award_id: awardId, id: oldImage.id },
          });
          // if (desRes && oldImage.file_path) {
          //   customFileHelper.customFileUnlink(fs, oldImage.file_path);
          // }
        }
      }
      res.ok({
        message: res.__(sucMess),
      });
    } else {
      if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    if (req.file && req.file.path) customFileHelper.customFileUnlink(fs, req.file.path);
    next(error);
  }
};
