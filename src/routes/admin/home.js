import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  homeFileUpload,
  careerFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const homeRouter = Router();

homeRouter.get(
  "/section/info/hero",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.heroSectionDetails,
);

homeRouter.get(
  "/section/info/about-anctpl",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.aboutAnctplDetails,
);

homeRouter.get(
  "/section/info/more-about-anctpl",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.moreAboutAnctplDetails,
);

homeRouter.get(
  "/section/info/award-certificate",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.awardCertification,
);

homeRouter.get(
  "/section/info/success-story",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.blogDetails,
);

homeRouter.get(
  "/section/info/career",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.careerDetails,
);

homeRouter.get(
  "/section/info/news-event",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.newsEvent,
);

homeRouter.get(
  "/section/info/about-airindia-sats",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.aboutAirIndiaSats,
);

homeRouter.get(
  "/section/info/more-about-airindia-sats",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.moreAboutAirIndiaSats,
);

homeRouter.get(
  "/section/info/popular-service",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.popularServiceDetails,
);

homeRouter.get(
  "/section/info/our-progress",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.galleryDetails,
);

homeRouter.post(
  "/section/save/hero",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveHeroSection,
  adminController.homeController.saveHeroSection,
);

homeRouter.post(
  "/section/delete/hero",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  adminValidation.homeValidation.deleteHeroSection,
  adminController.homeController.deleteHeroSection,
);

homeRouter.post(
  "/section/save/about-anctpl",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveAboutAnctpl,
  adminController.homeController.saveAboutAnctpl,
);

homeRouter.post(
  "/section/save/more-about-anctpl",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveMoreAboutAnctpl,
  adminController.homeController.saveMoreAboutAnctpl,
);

homeRouter.post(
  "/section/save/award-certificate",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  adminValidation.homeValidation.saveAwardCertification,
  adminController.homeController.saveAwardCertification,
);

homeRouter.post(
  "/section/save/success-story",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  adminValidation.homeValidation.saveBlog,
  adminController.homeController.saveBlog,
);

homeRouter.post(
  "/section/save/career",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  customFileHelper.customFileUpload(
    careerFileUpload.fields([
      { name: "file", maxCount: 1 },
      { name: "file_certificates", maxCount: 1 },
    ]),
  ),
  adminValidation.homeValidation.saveCareer,
  adminController.homeController.saveCareer,
);

homeRouter.post(
  "/section/save/news-event",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  adminValidation.homeValidation.saveNewsEvent,
  adminController.homeController.saveNewsEvent,
);

homeRouter.post(
  "/section/save/about-airindia-sats",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  adminValidation.homeValidation.saveAboutAirIndiaSats,
  adminController.homeController.saveAboutAirIndiaSats,
);

homeRouter.post(
  "/section/save/more-about-airindia-sats",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  customFileHelper.customFileUpload(homeFileUpload.array("files")),
  adminValidation.homeValidation.saveMoreAboutAirIndiaSats,
  adminController.homeController.saveMoreAboutAirIndiaSats,
);

homeRouter.post(
  "/section/delete/more-about-airindia-sats/image",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.delete"]),
  adminValidation.homeValidation.deleteMoreAboutAirIndiaSatsImage,
  adminController.homeController.deleteMoreAboutAirIndiaFile,
);

homeRouter.post(
  "/section/save/popular-service",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  adminValidation.homeValidation.savePopularService,
  adminController.homeController.savePopularService,
);

homeRouter.post(
  "/section/save/our-progress",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  adminValidation.homeValidation.saveGallery,
  adminController.homeController.saveGallery,
);

homeRouter.get(
  "/section/info/contact-us",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.view"]),
  adminController.homeController.contactUs,
);

homeRouter.post(
  "/section/save/contact-us",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.home.edit"]),
  adminValidation.homeValidation.saveContactUs,
  adminController.homeController.saveContactUs,
);

export { homeRouter };
