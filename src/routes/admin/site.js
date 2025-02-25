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
  //userAdminAccessControl(["user_management.list"]),
  adminController.newsController.announcementTypeList,
);

siteRouter.get(
  "/faq-category",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminController.faqController.faqCategoryList,
);

siteRouter.get(
  "/award-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.homeValidation.awardList,
  adminController.homeController.awardList,
);

siteRouter.get(
  "/blog-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.homeValidation.blogList,
  adminController.homeController.blogList,
);

siteRouter.get(
  "/news-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.homeValidation.newsList,
  adminController.homeController.newsList,
);

siteRouter.get(
  "/client-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.homeValidation.clientList,
  adminController.homeController.clientList,
);

siteRouter.get(
  "/partner-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.aboutValidation.partnerList,
  adminController.aboutController.partnerList,
);

siteRouter.get(
  "/service-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.homeValidation.serviceList,
  adminController.homeController.serviceList,
);

siteRouter.get(
  "/gallery-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.homeValidation.galleryList,
  adminController.homeController.galleryList,
);

siteRouter.get(
  "/job-applicant/status-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.galleryList,
  adminController.careerController.jobApplicantStatusList,
);

export { siteRouter };
