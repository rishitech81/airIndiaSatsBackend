import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { customDateTimeHelper, generalHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";
import {
  contentModificationService,
  notificationService,
  userPermissionService,
} from "../../../services/index.js";

/**
 * cmsAdd
 * @param req
 * @param res
 */
export const cmsAdd = async (req, res, next) => {
  try {
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) {
      if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (
        req.files &&
        req.files.blone_file_rec &&
        req.files.blone_file_rec[0] &&
        req.files.blone_file_rec[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_rec[0].path);
      if (
        req.files &&
        req.files.blone_file_sqa_up &&
        req.files.blone_file_sqa_up[0] &&
        req.files.blone_file_sqa_up[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_up[0].path);
      if (
        req.files &&
        req.files.blone_file_sqa_dn &&
        req.files.blone_file_sqa_dn[0] &&
        req.files.blone_file_sqa_dn[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_dn[0].path);
      if (
        req.files &&
        req.files.bltwo_strip_file &&
        req.files.bltwo_strip_file[0] &&
        req.files.bltwo_strip_file[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.bltwo_strip_file[0].path);
      if (
        req.files &&
        req.files.blfour_file &&
        req.files.blfour_file[0] &&
        req.files.blfour_file[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blfour_file[0].path);
      throw StatusError.badRequest(res.__("Invalid user id"));
    }
    const userRole = req.userDetails.user_type ?? "";
    const roleId = req.userDetails.user_role_id ?? "";
    if (!userRole) {
      if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (
        req.files &&
        req.files.blone_file_rec &&
        req.files.blone_file_rec[0] &&
        req.files.blone_file_rec[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_rec[0].path);
      if (
        req.files &&
        req.files.blone_file_sqa_up &&
        req.files.blone_file_sqa_up[0] &&
        req.files.blone_file_sqa_up[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_up[0].path);
      if (
        req.files &&
        req.files.blone_file_sqa_dn &&
        req.files.blone_file_sqa_dn[0] &&
        req.files.blone_file_sqa_dn[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_dn[0].path);
      if (
        req.files &&
        req.files.bltwo_strip_file &&
        req.files.bltwo_strip_file[0] &&
        req.files.bltwo_strip_file[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.bltwo_strip_file[0].path);
      if (
        req.files &&
        req.files.blfour_file &&
        req.files.blfour_file[0] &&
        req.files.blfour_file[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blfour_file[0].path);
      throw StatusError.badRequest(res.__("Invalid user role"));
    }
    const reqBody = req.body;
    const pageTitle = reqBody.page_title ? reqBody.page_title : "";
    const pageMenu = reqBody.page_menu ? reqBody.page_menu : "";
    const pageBannerTitle = reqBody.display_text ? reqBody.display_text : "";
    const pageStatus = reqBody.status ? reqBody.status : "";

    let fileLocation = "";
    let fileName = "";
    if (req.files && req.files.file && req.files.file.length > 0) {
      const fileDetails = req.files.file[0];
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination + "/" + fileName : "";
    }

    let fileRecLocation = "";
    let fileRecName = "";
    if (req.files && req.files.blone_file_rec && req.files.blone_file_rec.length > 0) {
      const fileDetails = req.files.blone_file_rec[0];
      fileRecName = fileDetails.filename ? fileDetails.filename : "";
      fileRecLocation = fileDetails.destination ? fileDetails.destination + "/" + fileRecName : "";
    }

    let fileSqaUpLocation = "";
    let fileSqaUpName = "";
    if (req.files && req.files.blone_file_sqa_up && req.files.blone_file_sqa_up.length > 0) {
      const fileDetails = req.files.blone_file_sqa_up[0];
      fileSqaUpName = fileDetails.filename ? fileDetails.filename : "";
      fileSqaUpLocation = fileDetails.destination
        ? fileDetails.destination + "/" + fileSqaUpName
        : "";
    }

    let fileSqaDnLocation = "";
    let fileSqaDnName = "";
    if (req.files && req.files.blone_file_sqa_dn && req.files.blone_file_sqa_dn.length > 0) {
      const fileDetails = req.files.blone_file_sqa_dn[0];
      fileSqaDnName = fileDetails.filename ? fileDetails.filename : "";
      fileSqaDnLocation = fileDetails.destination
        ? fileDetails.destination + "/" + fileSqaDnName
        : "";
    }

    let fileStripLocation = "";
    let fileStripName = "";
    if (req.files && req.files.bltwo_strip_file && req.files.bltwo_strip_file.length > 0) {
      const fileDetails = req.files.bltwo_strip_file[0];
      fileStripName = fileDetails.filename ? fileDetails.filename : "";
      fileStripLocation = fileDetails.destination
        ? fileDetails.destination + "/" + fileStripName
        : "";
    }

    let fileFourLocation = "";
    let fileFourName = "";
    if (req.files && req.files.blfour_file && req.files.blfour_file.length > 0) {
      const fileDetails = req.files.blfour_file[0];
      fileFourName = fileDetails.filename ? fileDetails.filename : "";
      fileFourLocation = fileDetails.destination
        ? fileDetails.destination + "/" + fileFourName
        : "";
    }

    // check duplicate page title exists
    const isExists = await model.cmsCustomPage.findOne({
      //attributes: ["id", "title", "slug", "type"],
      where: {
        page_menu: pageMenu,
      },
    });
    if (isExists) {
      if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
        customFileHelper.customFileUnlink(fs, req.files.file[0].path);
      if (
        req.files &&
        req.files.blone_file_rec &&
        req.files.blone_file_rec[0] &&
        req.files.blone_file_rec[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_rec[0].path);
      if (
        req.files &&
        req.files.blone_file_sqa_up &&
        req.files.blone_file_sqa_up[0] &&
        req.files.blone_file_sqa_up[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_up[0].path);
      if (
        req.files &&
        req.files.blone_file_sqa_dn &&
        req.files.blone_file_sqa_dn[0] &&
        req.files.blone_file_sqa_dn[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_dn[0].path);
      if (
        req.files &&
        req.files.bltwo_strip_file &&
        req.files.bltwo_strip_file[0] &&
        req.files.bltwo_strip_file[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.bltwo_strip_file[0].path);
      if (
        req.files &&
        req.files.blfour_file &&
        req.files.blfour_file[0] &&
        req.files.blfour_file[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blfour_file[0].path);
      throw StatusError.badRequest(res.__("This page menu is already exist"));
    }

    const whl = true;
    let slugName = "";
    let rslug = pageMenu;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.cmsCustomPage.findOne({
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

    const inputDetails = {
      uuid: uuidv4(),
      page_menu: pageMenu,
      page_title: pageTitle,
      slug_name: slugName,
      meta: pageTitle,
      display_text: pageBannerTitle,
      file_path: fileLocation,
      blone_caption_text: !reqBody.blone_caption_text ? null : reqBody.blone_caption_text,
      blone_title: !reqBody.blone_title ? null : reqBody.blone_title,
      blone_short_quotes: !reqBody.blone_short_quotes ? null : reqBody.blone_short_quotes,
      blone_description: !reqBody.blone_description ? null : reqBody.blone_description,
      blone_feature_list: !reqBody.blone_feature_list ? null : reqBody.blone_feature_list,
      blone_file_rec: fileRecLocation,
      blone_file_sqa_up: fileSqaUpLocation,
      blone_file_sqa_dn: fileSqaDnLocation,
      bltwo_strip_file: fileStripLocation,
      blthree_caption_text: !reqBody.blthree_caption_text ? null : reqBody.blthree_caption_text,
      blthree_title: !reqBody.blthree_title ? null : reqBody.blthree_title,
      blthree_description: !reqBody.blthree_description ? null : reqBody.blthree_description,
      blthree_feature_list: !reqBody.blthree_feature_list ? null : reqBody.blthree_feature_list,
      blfour_caption_text: !reqBody.blfour_caption_text ? null : reqBody.blfour_caption_text,
      blfour_title: !reqBody.blfour_title ? null : reqBody.blfour_title,
      blfour_description: !reqBody.blfour_description ? null : reqBody.blfour_description,
      blfour_feature_list: !reqBody.blfour_feature_list ? null : reqBody.blfour_feature_list,
      blfour_file: fileFourLocation,
      blfive_title: !reqBody.blfive_title ? null : reqBody.blfive_title,
      blfive_description: !reqBody.blfive_description ? null : reqBody.blfive_description,
      blfive_feature_list: !reqBody.blfive_feature_list ? null : reqBody.blfive_feature_list,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: loginUserId,
      status: pageStatus,
    };
    let insRes;
    let sucMess = "success";
    if (userRole == "superadmin" || userRole == "administrator" || userRole == "approver") {
      const check = await userPermissionService.checkUserPermission(roleId, loginUserId, [
        "setting.site_setting.add",
      ]);
      if (check) {
        insRes = await model.cmsCustomPage.create(inputDetails);
      } else {
        insRes = null;
      }
    } else {
      insRes = await model.tempCmsCustomPage.create(inputDetails);
      if (insRes && insRes.id > 0) {
        sucMess = "Your addition request has been save successfully. Please wait for approval!";
        await contentModificationService.addRequest({
          temp_id: insRes.id,
          request_for: "pages",
          action_type: "add",
          created_at: inputDetails.created_at,
          created_by: inputDetails.created_by,
        });
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "update",
            title: `A new custom page addition requested`,
            item_id: insRes.id,
            item_description: `A new custom page "${inputDetails.page_title}" addition requested by publisher`,
            item: inputDetails,
          },
          null,
          ["setting.site_setting.status_change"],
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
      if (
        req.files &&
        req.files.blone_file_rec &&
        req.files.blone_file_rec[0] &&
        req.files.blone_file_rec[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_rec[0].path);
      if (
        req.files &&
        req.files.blone_file_sqa_up &&
        req.files.blone_file_sqa_up[0] &&
        req.files.blone_file_sqa_up[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_up[0].path);
      if (
        req.files &&
        req.files.blone_file_sqa_dn &&
        req.files.blone_file_sqa_dn[0] &&
        req.files.blone_file_sqa_dn[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_dn[0].path);
      if (
        req.files &&
        req.files.bltwo_strip_file &&
        req.files.bltwo_strip_file[0] &&
        req.files.bltwo_strip_file[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.bltwo_strip_file[0].path);
      if (
        req.files &&
        req.files.blfour_file &&
        req.files.blfour_file[0] &&
        req.files.blfour_file[0].path
      )
        customFileHelper.customFileUnlink(fs, req.files.blfour_file[0].path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    console.log(error);
    if (req.files && req.files.file && req.files.file[0] && req.files.file[0].path)
      customFileHelper.customFileUnlink(fs, req.files.file[0].path);
    if (
      req.files &&
      req.files.blone_file_rec &&
      req.files.blone_file_rec[0] &&
      req.files.blone_file_rec[0].path
    )
      customFileHelper.customFileUnlink(fs, req.files.blone_file_rec[0].path);
    if (
      req.files &&
      req.files.blone_file_sqa_up &&
      req.files.blone_file_sqa_up[0] &&
      req.files.blone_file_sqa_up[0].path
    )
      customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_up[0].path);
    if (
      req.files &&
      req.files.blone_file_sqa_dn &&
      req.files.blone_file_sqa_dn[0] &&
      req.files.blone_file_sqa_dn[0].path
    )
      customFileHelper.customFileUnlink(fs, req.files.blone_file_sqa_dn[0].path);
    if (
      req.files &&
      req.files.bltwo_strip_file &&
      req.files.bltwo_strip_file[0] &&
      req.files.bltwo_strip_file[0].path
    )
      customFileHelper.customFileUnlink(fs, req.files.bltwo_strip_file[0].path);
    if (
      req.files &&
      req.files.blfour_file &&
      req.files.blfour_file[0] &&
      req.files.blfour_file[0].path
    )
      customFileHelper.customFileUnlink(fs, req.files.blfour_file[0].path);
    next(error);
  }
};
