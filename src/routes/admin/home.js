import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  homeFileUpload
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const homeRouter = Router();

homeRouter.get(
  "/section/info/hero",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.heroSectionDetails,
);

homeRouter.get(
  "/section/info/about-anctpl",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.aboutAnctplDetails,
);

homeRouter.get(
  "/section/info/more-about-anctpl",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.moreAboutAnctplDetails,
);

homeRouter.get(
  "/section/info/award-certificate",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.awardCertification,
);

homeRouter.get(
  "/section/info/success-story",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.blogDetails,
);

// newsRouter.get(
//   "/type",
//   validateApiKey,
//   validateAccessToken,
//   //userAdminAccessControl(["user_management.view"]),
//   adminController.newsController.announcementTypeList,
// );

// newsRouter.get(
//   "/details/:id",
//   validateApiKey,
//   validateAccessToken,
//   //userAdminAccessControl(["user_management.view"]),
//   adminValidation.newsValidation.newsDetails,
//   adminController.newsController.newsDetails,
// );

// newsRouter.post(
//   "/delete",
//   validateApiKey,
//   validateAccessToken,
//   ///userAdminAccessControl(["user_management.delete"]),
//   adminValidation.newsValidation.deleteNews,
//   adminController.newsController.deleteNews,
// );


homeRouter.post(
  "/section/save/hero",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveHeroSection,
  adminController.homeController.saveHeroSection,
);

homeRouter.post(
  "/section/delete/hero",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  adminValidation.homeValidation.deleteHeroSection,
  adminController.homeController.deleteHeroSection,
);

homeRouter.post(
  "/section/save/about-anctpl",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveAboutAnctpl,
  adminController.homeController.saveAboutAnctpl,
);

homeRouter.post(
  "/section/save/more-about-anctpl",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveMoreAboutAnctpl,
  adminController.homeController.saveMoreAboutAnctpl,
);

homeRouter.post(
  "/section/save/award-certificate",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  adminValidation.homeValidation.saveAwardCertification,
  adminController.homeController.saveAwardCertification,
);

homeRouter.post(
  "/section/save/success-story",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  adminValidation.homeValidation.saveBlog,
  adminController.homeController.saveBlog,
);

// newsRouter.post(
//   "/add",
//   validateApiKey,
//   validateAccessToken,
//   //userAdminAccessControl(["user_management.addd"]),
//   customFileHelper.customFileUpload(newsFileUpload.single("file")),
//   adminValidation.newsValidation.addNews,
//   adminController.newsController.addNews,
// );

export { homeRouter };
