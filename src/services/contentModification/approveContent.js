import model from "../../models/index.js";
import { customDateTimeHelper } from "../../helpers/index.js";
import { contentModificationService, notificationService } from "../index.js";
import { GLOBAL_PARAMS } from "../../utils/constants.js";

export const approveContent = async (req) => {
  let retRes = false;
  const loginUserId = req.userDetails.userId;
  const tempId = req.body.temp_id ? req.body.temp_id : ""; //temp id
  if (tempId) {
    const contentModificationRequest = await model.contentModificationRequest.findOne({
      where: { temp_id: tempId, id: req.body.id },
    });
    const requestFor = contentModificationRequest.request_for
      ? contentModificationRequest.request_for
      : "";

    if (contentModificationRequest && requestFor == "teams") {
      const requestedBy = contentModificationRequest.created_by;
      const tempTeam = await model.tempTeam.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your team addition request approved`;
          noDes = `Your team "${tempTeam.member_name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your team modification request approved`;
          noDes = `Your team "${tempTeam.member_name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your team deletion request approved`;
          noDes = `Your team "${tempTeam.member_name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveTeamContent(
          contentModificationRequest.action_type,
          tempTeam,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempTeam,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "clients") {
      const requestedBy = contentModificationRequest.created_by;
      const tempClient = await model.tempClient.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your clientele addition request approved`;
          noDes = `Your clientele "${tempClient.client_name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your clientele modification request approved`;
          noDes = `Your clientele "${tempClient.client_name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your clientele deletion request approved`;
          noDes = `Your clientele "${tempClient.client_name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveClientContent(
          contentModificationRequest.action_type,
          tempClient,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempClient,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "galleries") {
      const requestedBy = contentModificationRequest.created_by;
      const tempGallery = await model.tempGallery.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your gallery addition request approved`;
          noDes = `Your gallery "${tempGallery.title}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your gallery modification request approved`;
          noDes = `Your gallery "${tempGallery.title}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your gallery deletion request approved`;
          noDes = `Your gallery "${tempGallery.title}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveGalleryContent(
          contentModificationRequest.action_type,
          tempGallery,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempGallery,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "services") {
      const requestedBy = contentModificationRequest.created_by;
      const tempService = await model.tempService.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your service addition request approved`;
          noDes = `Your service "${tempService.name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your service modification request approved`;
          noDes = `Your service "${tempService.name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your service deletion request approved`;
          noDes = `Your service "${tempService.name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveServiceContent(
          contentModificationRequest.action_type,
          tempService,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempService,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "enquiry") {
      const requestedBy = contentModificationRequest.created_by;
      const tempContactUs = await model.tempContactUs.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your enquiry addition request approved`;
          noDes = `Your enquiry "${tempContactUs.name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your enquiry modification request approved`;
          noDes = `Your enquiry "${tempContactUs.name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your enquiry deletion request approved`;
          noDes = `Your enquiry "${tempContactUs.name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveEnquiryContent(
          contentModificationRequest.action_type,
          tempContactUs,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempContactUs,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "awards") {
      const requestedBy = contentModificationRequest.created_by;
      const tempAward = await model.tempAward.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your award addition request approved`;
          noDes = `Your award "${tempAward.award_title}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your award modification request approved`;
          noDes = `Your award "${tempAward.award_title}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your award deletion request approved`;
          noDes = `Your award "${tempAward.award_title}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveAwardContent(
          contentModificationRequest.action_type,
          tempAward,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempAward,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "news") {
      const requestedBy = contentModificationRequest.created_by;
      const tempNews = await model.tempNews.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your News & Event addition request approved`;
          noDes = `Your News & Event "${tempNews.title}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your News & Event modification request approved`;
          noDes = `Your News & Event "${tempNews.title}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your News & Event deletion request approved`;
          noDes = `Your News & Event "${tempNews.title}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveNewsContent(
          contentModificationRequest.action_type,
          tempNews,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempNews,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "blogs") {
      const requestedBy = contentModificationRequest.created_by;
      const tempBlog = await model.tempBlog.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your success story addition request approved`;
          noDes = `Your success story "${tempBlog.blog_title}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your success story modification request approved`;
          noDes = `Your success story "${tempBlog.blog_title}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your success story deletion request approved`;
          noDes = `Your success story "${tempBlog.blog_title}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveBlogContent(
          contentModificationRequest.action_type,
          tempBlog,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempBlog,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "tenders") {
      const requestedBy = contentModificationRequest.created_by;
      const tempTender = await model.tempTender.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your tender addition request approved`;
          noDes = `Your tender "${tempTender.name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your tender modification request approved`;
          noDes = `Your tender "${tempTender.name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your tender deletion request approved`;
          noDes = `Your tender "${tempTender.name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveTenderContent(
          contentModificationRequest.action_type,
          tempTender,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempTender,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "jobs") {
      const requestedBy = contentModificationRequest.created_by;
      const tempJob = await model.tempJob.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your job addition request approved`;
          noDes = `Your job "${tempJob.title}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your job modification request approved`;
          noDes = `Your job "${tempJob.title}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your job deletion request approved`;
          noDes = `Your job "${tempJob.title}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveJobContent(
          contentModificationRequest.action_type,
          tempJob,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempJob,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "job_applicants") {
      const requestedBy = contentModificationRequest.created_by;
      const tempJobApplicant = await model.tempJobApplicant.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your job applicant addition request approved`;
          noDes = `Your job applicant "${tempJobApplicant.applicant_name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your job applicant modification request approved`;
          noDes = `Your job applicant "${tempJobApplicant.applicant_name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your job applicant deletion request approved`;
          noDes = `Your job applicant "${tempJobApplicant.applicant_name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveJobApplicantContent(
          contentModificationRequest.action_type,
          tempJobApplicant,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempJobApplicant,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "credentials") {
      const requestedBy = contentModificationRequest.created_by;
      const tempCredential = await model.tempCredential.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your credential addition request approved`;
          noDes = `Your credential "${tempCredential.title}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your credential modification request approved`;
          noDes = `Your credential "${tempCredential.title}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your credential deletion request approved`;
          noDes = `Your credential "${tempCredential.title}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveCredentialContent(
          contentModificationRequest.action_type,
          tempCredential,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempCredential,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "credential_categories") {
      const requestedBy = contentModificationRequest.created_by;
      const tempCredentialCategory = await model.tempCredentialCategory.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your credential category addition request approved`;
          noDes = `Your credential category "${tempCredentialCategory.name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your credential category modification request approved`;
          noDes = `Your credential category "${tempCredentialCategory.name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your credential category deletion request approved`;
          noDes = `Your credential category "${tempCredentialCategory.name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveCredentialCategoryContent(
          contentModificationRequest.action_type,
          tempCredentialCategory,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempCredentialCategory,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "certificates") {
      const requestedBy = contentModificationRequest.created_by;
      const tempCertificate = await model.tempCertificate.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your credential cartificate addition request approved`;
          noDes = `Your credential cartificate "${tempCertificate.name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your credential cartificate modification request approved`;
          noDes = `Your credential cartificate "${tempCertificate.name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your credential cartificate deletion request approved`;
          noDes = `Your credential cartificate "${tempCertificate.name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveCredentialCertificateContent(
          contentModificationRequest.action_type,
          tempCertificate,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempCertificate,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "contact_purposes") {
      const requestedBy = contentModificationRequest.created_by;
      const tempContactPurpose = await model.tempContactPurpose.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your contact purpose addition request approved`;
          noDes = `Your contact purpose "${tempContactPurpose.name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your contact purpose modification request approved`;
          noDes = `Your contact purpose "${tempContactPurpose.name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your contact purpose deletion request approved`;
          noDes = `Your contact purpose "${tempContactPurpose.name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveContactPurposeContent(
          contentModificationRequest.action_type,
          tempContactPurpose,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempContactPurpose,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "faqs") {
      const requestedBy = contentModificationRequest.created_by;
      const tempFaq = await model.tempFaq.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your faq addition request approved`;
          noDes = `Your faq "${tempFaq.question}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your faq modification request approved`;
          noDes = `Your faq "${tempFaq.question}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your faq deletion request approved`;
          noDes = `Your faq "${tempFaq.question}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveFaqContent(
          contentModificationRequest.action_type,
          tempFaq,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempFaq,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "faq_categories") {
      const requestedBy = contentModificationRequest.created_by;
      const tempFaqCategory = await model.tempFaqCategory.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your faq category addition request approved`;
          noDes = `Your faq category "${tempFaqCategory.name}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your faq category modification request approved`;
          noDes = `Your faq category "${tempFaqCategory.name}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your faq category deletion request approved`;
          noDes = `Your faq category "${tempFaqCategory.name}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveFaqCategoryContent(
          contentModificationRequest.action_type,
          tempFaqCategory,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempFaqCategory,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "custom_pages") {
      const requestedBy = contentModificationRequest.created_by;
      const tempCmsPage = await model.tempCmsPage.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your CMS addition request approved`;
          noDes = `Your "${tempCmsPage.title}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your CMS modification request approved`;
          noDes = `Your "${tempCmsPage.title}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your CMS deletion request approved`;
          noDes = `Your "${tempCmsPage.title}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveCmsPageContent(
          contentModificationRequest.action_type,
          tempCmsPage,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempCmsPage,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "pages") {
      const requestedBy = contentModificationRequest.created_by;
      const tempCmsCustomPage = await model.tempCmsCustomPage.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your custom page addition request approved`;
          noDes = `Your "${tempCmsCustomPage.page_title}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your custom page modification request approved`;
          noDes = `Your "${tempCmsCustomPage.page_title}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your custom page deletion request approved`;
          noDes = `Your "${tempCmsCustomPage.page_title}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveCmsCustomPageContent(
          contentModificationRequest.action_type,
          tempCmsCustomPage,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempCmsCustomPage,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "page_content") {
      const requestedBy = contentModificationRequest.created_by;
      const tempSitePage = await model.tempSitePage.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your custom page addition request approved`;
          noDes = `Your "${GLOBAL_PARAMS.PAGE_CONTENT_KEY[tempSitePage.key_name]}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your custom page modification request approved`;
          noDes = `Your "${GLOBAL_PARAMS.PAGE_CONTENT_KEY[tempSitePage.key_name]}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your custom page deletion request approved`;
          noDes = `Your "${GLOBAL_PARAMS.PAGE_CONTENT_KEY[tempSitePage.key_name]}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveSitePageContent(
          contentModificationRequest.action_type,
          tempSitePage,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempSitePage,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "home_page") {
      const requestedBy = contentModificationRequest.created_by;
      const tempSiteSetting = await model.tempSiteSetting.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your home content addition request approved`;
          noDes = `Your "${GLOBAL_PARAMS.SITE_CONTENT_KEY[tempSiteSetting.key_name]}" addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your home content  modification request approved`;
          noDes = `Your "${GLOBAL_PARAMS.SITE_CONTENT_KEY[tempSiteSetting.key_name]}" modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your home content deletion request approved`;
          noDes = `Your "${GLOBAL_PARAMS.SITE_CONTENT_KEY[tempSiteSetting.key_name]}" deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveHomePageContent(
          contentModificationRequest.action_type,
          tempSiteSetting,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempSiteSetting,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    } else if (contentModificationRequest && requestFor == "site_info") {
      const requestedBy = contentModificationRequest.created_by;
      const tempSiteSettingInfo = await model.tempSiteSettingInfo.findOne({
        where: { id: contentModificationRequest.temp_id },
      });
      const [upResp] = await model.contentModificationRequest.update(
        {
          status: "approved",
          comment: req.body.comment ?? null,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId ?? null,
        },
        {
          where: { id: contentModificationRequest.id },
        },
      );
      if (upResp > 0) {
        let noTitle = "";
        let noDes = "";
        if (contentModificationRequest.action_type == "add") {
          noTitle = `Your site content addition request approved`;
          noDes = `Your site info addition requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "edit") {
          noTitle = `Your site content  modification request approved`;
          noDes = `Your site info modification requested has been approved by Approver`;
        } else if (contentModificationRequest.action_type == "delete") {
          noTitle = `Your site content deletion request approved`;
          noDes = `Your site info deletion requested has been approved by Approver`;
        }
        await contentModificationService.approveContents.approveSiteSettingInfo(
          contentModificationRequest.action_type,
          tempSiteSettingInfo,
          loginUserId,
        );
        await notificationService.generateNotificationForContentApproval(
          {
            created_by: loginUserId,
            notification_type: "content_approval",
            type: "alert",
            title: noTitle,
            item_id: contentModificationRequest.temp_id,
            item_description: noDes,
            item: tempSiteSettingInfo,
          },
          requestedBy,
          [],
        );
        retRes = true;
      }
    }
  }
  return retRes;
};
