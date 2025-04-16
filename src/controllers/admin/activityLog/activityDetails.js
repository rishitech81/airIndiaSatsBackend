import { StatusError } from "../../../config/index.js";
import { contentModificationService } from "../../../services/index.js";
import model from "../../../models/index.js";

/**
 * activityDetails
 * @param req
 * @param res
 */
export const activityDetails = async (req, res, next) => {
  try {
    const reqBody = req.params;
    const loginUserId = req.userDetails.userId;
    const id = reqBody.id ? reqBody.id : ""; //request id

    if (!id) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.contentModificationRequest.findOne({
      where: { uuid: id, created_by: loginUserId },
    });
    if (!checkId) throw StatusError.badRequest(res.__("Invalid id"));

    let resultData = {};
    resultData.request_details = checkId ?? {};
    if (checkId.request_for == "teams") {
      const teamContentDetails = await contentModificationService.teamContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...teamContentDetails };
    } else if (checkId.request_for == "clients") {
      const teamContentDetails = await contentModificationService.clientContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...teamContentDetails };
    } else if (checkId.request_for == "galleries") {
      const galleryContentDetails = await contentModificationService.galleryContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...galleryContentDetails };
    } else if (checkId.request_for == "services") {
      const serviceContentDetails = await contentModificationService.serviceContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...serviceContentDetails };
    } else if (checkId.request_for == "enquiry") {
      const enquiryContentDetails = await contentModificationService.enquiryContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...enquiryContentDetails };
    } else if (checkId.request_for == "awards") {
      const awardContentDetails = await contentModificationService.awardContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...awardContentDetails };
    } else if (checkId.request_for == "news") {
      const newsContentDetails = await contentModificationService.newsContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...newsContentDetails };
    } else if (checkId.request_for == "blogs") {
      const blogContentDetails = await contentModificationService.blogContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...blogContentDetails };
    } else if (checkId.request_for == "tenders") {
      const tenderContentDetails = await contentModificationService.tenderContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...tenderContentDetails };
    } else if (checkId.request_for == "jobs") {
      const jobContentDetails = await contentModificationService.jobContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...jobContentDetails };
    } else if (checkId.request_for == "job_applicants") {
      const jobApplicantContentDetails =
        await contentModificationService.jobApplicantContentDetails(
          checkId.temp_id,
          checkId.action_type,
        );
      resultData = { ...resultData, ...jobApplicantContentDetails };
    } else if (checkId.request_for == "credentials") {
      const credentialContentDetails = await contentModificationService.credentialContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...credentialContentDetails };
    } else if (checkId.request_for == "credential_categories") {
      const credentialCategoryContentDetails =
        await contentModificationService.credentialCategoryContentDetails(
          checkId.temp_id,
          checkId.action_type,
        );
      resultData = { ...resultData, ...credentialCategoryContentDetails };
    } else if (checkId.request_for == "certificates") {
      const credentialCertificateContentDetails =
        await contentModificationService.credentialCertificateContentDetails(
          checkId.temp_id,
          checkId.action_type,
        );
      resultData = { ...resultData, ...credentialCertificateContentDetails };
    } else if (checkId.request_for == "contact_purposes") {
      const contactPurposeContentDetails =
        await contentModificationService.contactPurposeContentDetails(
          checkId.temp_id,
          checkId.action_type,
        );
      resultData = { ...resultData, ...contactPurposeContentDetails };
    } else if (checkId.request_for == "faqs") {
      const faqContentDetails = await contentModificationService.faqContentDetails(
        checkId.temp_id,
        checkId.action_type,
      );
      resultData = { ...resultData, ...faqContentDetails };
    }

    res.ok(resultData ? resultData : {});
  } catch (error) {
    console.log(error);
    next(error);
  }
};
