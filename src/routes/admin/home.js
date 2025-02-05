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
