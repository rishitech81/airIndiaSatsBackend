import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  aboutFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const aboutRouter = Router();

aboutRouter.get(
  "/about/page",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.about_us.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.aboutController.aboutUs,
);

aboutRouter.post(
  "/about/section/save/banner",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.about_us.edit"]),
  customFileHelper.customFileUpload(aboutFileUpload.single("file")),
  adminValidation.aboutValidation.saveAboutBanner,
  adminController.aboutController.saveAboutBanner,
);

aboutRouter.post(
  "/about/section/save/about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.about_us.edit"]),
  customFileHelper.customFileUpload(aboutFileUpload.single("file")),
  adminValidation.aboutValidation.saveAboutText,
  adminController.aboutController.saveAboutText,
);

aboutRouter.post(
  "/about/section/save/business-excellence",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.about_us.edit"]),
  customFileHelper.customFileUpload(
    aboutFileUpload.fields([
      { name: "file", maxCount: 1 },
      { name: "file_1", maxCount: 1 },
    ]),
  ),
  adminValidation.aboutValidation.saveBusinessExcellence,
  adminController.aboutController.saveBusinessExcellence,
);

aboutRouter.post(
  "/about/section/save/career-cta",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.about_us.edit"]),
  customFileHelper.customFileUpload(aboutFileUpload.array("files")),
  adminValidation.aboutValidation.saveCareerCta,
  adminController.aboutController.saveCareerCta,
);

aboutRouter.post(
  "/about/section/delete/career-cta/image",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.about_us.delete"]),
  adminValidation.aboutValidation.deleteCareerCtaImage,
  adminController.aboutController.deleteCareerCtaImage,
);

aboutRouter.post(
  "/about/section/save/news-event",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.about_us.edit"]),
  adminValidation.aboutValidation.saveNewsEvent,
  adminController.aboutController.saveNewsEvent,
);

aboutRouter.post(
  "/about/section/save/partner",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.about_us.edit"]),
  adminValidation.aboutValidation.savePartner,
  adminController.aboutController.savePartner,
);

aboutRouter.get(
  "/more-about/page",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.more_about_us.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.aboutController.moreAboutUs,
);

aboutRouter.post(
  "/more-about/section/save/banner",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.more_about_us.edit"]),
  customFileHelper.customFileUpload(aboutFileUpload.single("file")),
  adminValidation.aboutValidation.saveMoreAboutBanner,
  adminController.aboutController.saveMoreAboutBanner,
);

aboutRouter.post(
  "/more-about/section/save/about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.more_about_us.edit"]),
  customFileHelper.customFileUpload(
    aboutFileUpload.fields([
      { name: "file", maxCount: 1 },
      { name: "file_1", maxCount: 1 },
    ]),
  ),
  adminValidation.aboutValidation.saveMoreAboutText,
  adminController.aboutController.saveMoreAboutText,
);

aboutRouter.post(
  "/more-about/section/save/company-info",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.more_about_us.edit"]),
  adminValidation.aboutValidation.saveMoreAboutCompanyInfo,
  adminController.aboutController.saveMoreAboutCompanyInfo,
);

aboutRouter.post(
  "/more-about/section/save/main-content",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.more_about_us.edit"]),
  adminValidation.aboutValidation.saveMoreAboutMainContent,
  adminController.aboutController.saveMoreAboutMainContent,
);

aboutRouter.post(
  "/more-about/section/save/clients",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.more_about_us.edit"]),
  adminValidation.aboutValidation.saveMoreAboutClient,
  adminController.aboutController.saveMoreAboutClient,
);

aboutRouter.post(
  "/more-about/section/save/client-review",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.more_about_us.edit"]),
  adminValidation.aboutValidation.saveMoreAboutClientReview,
  adminController.aboutController.saveMoreAboutClientReview,
);

export { aboutRouter };
