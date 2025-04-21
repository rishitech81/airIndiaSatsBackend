import model from "../../models/index.js";
import { Op } from "sequelize";

export const checkForPendingRequest = async (paramsData) => {
  let retStr = false;
  if (paramsData && paramsData?.id > 0) {
    let includeQuery = [];
    if (paramsData.request_for == "teams") {
      includeQuery.push({
        model: model.tempTeam,
        where: { team_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "clients") {
      includeQuery.push({
        model: model.tempTeam,
        where: { team_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "galleries") {
      includeQuery.push({
        model: model.tempGallery,
        where: { gallery_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "services") {
      includeQuery.push({
        model: model.tempService,
        where: { service_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "enquiry") {
      includeQuery.push({
        model: model.tempContactUs,
        where: { contact_us_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "awards") {
      includeQuery.push({
        model: model.tempAward,
        where: { award_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "news") {
      includeQuery.push({
        model: model.tempNews,
        where: { news_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "blogs") {
      includeQuery.push({
        model: model.tempBlog,
        where: { blog_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "tenders") {
      includeQuery.push({
        model: model.tempTender,
        where: { tender_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "jobs") {
      includeQuery.push({
        model: model.tempJob,
        where: { job_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "job_applicants") {
      includeQuery.push({
        model: model.tempJobApplicant,
        where: { job_applicant_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "credentials") {
      includeQuery.push({
        model: model.tempCredential,
        where: { credential_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "credential_categories") {
      includeQuery.push({
        model: model.tempCredential,
        where: { credential_category_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "certificates") {
      includeQuery.push({
        model: model.tempCertificate,
        where: { certificate_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "contact_purposes") {
      includeQuery.push({
        model: model.tempContactPurpose,
        where: { contact_purpose_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "faqs") {
      includeQuery.push({
        model: model.tempFaq,
        where: { faq_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "faq_categories") {
      includeQuery.push({
        model: model.tempFaqCategory,
        where: { faq_category_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "custom_pages") {
      includeQuery.push({
        model: model.tempCmsPage,
        where: { cms_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "pages") {
      includeQuery.push({
        model: model.tempCmsCustomPage,
        where: { custom_page_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "page_content") {
      includeQuery.push({
        model: model.tempSitePage,
        where: { site_page_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "home_page") {
      includeQuery.push({
        model: model.tempSiteSetting,
        where: { setting_id: paramsData.id },
        required: true,
      });
    } else if (paramsData.request_for == "site_info") {
      includeQuery.push({
        model: model.tempSiteSettingInfo,
        where: { setting_id: paramsData.id },
        required: true,
      });
    }
    if (includeQuery.length > 0) {
      const retRes = await model.contentModificationRequest.findOne({
        where: {
          status: "pending",
          request_for: paramsData.request_for,
          action_type: { [Op.ne]: "add" },
        },
        include: includeQuery,
      });
      if (retRes) {
        retStr = true;
      }
    }
  }
  return retStr;
};
