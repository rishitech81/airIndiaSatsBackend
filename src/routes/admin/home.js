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
  "/section/info/sec_1",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.sectionDetails1,
);

homeRouter.get(
  "/section/info/sec_2",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.sectionDetails2,
);

homeRouter.get(
  "/section/info/sec_3",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.sectionDetails3,
);

homeRouter.get(
  "/award-certificate/info",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.homeController.awardCertification,
);

// homeRouter.get(
//   "/success-story/info",
//   validateApiKey,
//   validateAccessToken,
//   //userAdminAccessControl(["user_management.list"]),
//   //adminValidation.homeValidation.sectionDetails1,
//   adminController.homeController.blogDetails,
// );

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
  "/section/save/sec_1",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveSection1,
  adminController.homeController.saveSection1,
);

homeRouter.post(
  "/section/save/sec_2",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveSection2,
  adminController.homeController.saveSection2,
);

homeRouter.post(
  "/section/save/sec_3",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(homeFileUpload.single("file")),
  adminValidation.homeValidation.saveSection3,
  adminController.homeController.saveSection3,
);

homeRouter.post(
  "/award-certificate/save",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  adminValidation.homeValidation.saveAwardCertification,
  adminController.homeController.saveAwardCertification,
);

// homeRouter.post(
//   "/success-story/save",
//   validateApiKey,
//   validateAccessToken,
//   //userAdminAccessControl(["user_management.update"]),
//   adminValidation.homeValidation.saveBlog,
//   adminController.homeController.saveBlog,
// );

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
