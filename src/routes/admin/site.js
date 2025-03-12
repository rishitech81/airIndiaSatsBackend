import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const siteRouter = Router();

siteRouter.get(
  "/announcement-type",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["news_event.list", "dashboard.list"]),
  adminController.newsController.announcementTypeList,
);

siteRouter.get(
  "/faq-category",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["faq.list"]),
  adminController.faqController.faqCategoryList,
);

siteRouter.get(
  "/award-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["award.list", "pages.home.list"]),
  adminValidation.homeValidation.awardList,
  adminController.homeController.awardList,
);

siteRouter.get(
  "/blog-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["success_story.list", "pages.home.list"]),
  adminValidation.homeValidation.blogList,
  adminController.homeController.blogList,
);

siteRouter.get(
  "/news-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["news_event.list", "pages.about_us.list", "pages.home.list"]),
  adminValidation.homeValidation.newsList,
  adminController.homeController.newsList,
);

siteRouter.get(
  "/client-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["clientele.list", "pages.more_about_us.list", "pages.home.list"]),
  adminValidation.homeValidation.clientList,
  adminController.homeController.clientList,
);

siteRouter.get(
  "/partner-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl([
    "clientele.list",
    "pages.about_us.list",
    "pages.more_about_us.list",
    "pages.home.list",
  ]),
  adminValidation.aboutValidation.partnerList,
  adminController.aboutController.partnerList,
);

siteRouter.get(
  "/service-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["service.list", "pages.service.list", "pages.home.list"]),
  adminValidation.homeValidation.serviceList,
  adminController.homeController.serviceList,
);

siteRouter.get(
  "/gallery-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["gallery.list", "pages.home.list"]),
  adminValidation.homeValidation.galleryList,
  adminController.homeController.galleryList,
);

siteRouter.get(
  "/job-applicant/status-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["career.list", "pages.career.list", "pages.home.list"]),
  adminController.careerController.jobApplicantStatusList,
);

siteRouter.get(
  "/credential-category",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.list", "pages.credential.list", "pages.home.list"]),
  adminController.credentialController.credentialCategoryList,
);

export { siteRouter };
