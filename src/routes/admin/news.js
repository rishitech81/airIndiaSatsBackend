import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  newsFileUpload
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const newsRouter = Router();

newsRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.newsValidation.newsList,
  adminController.newsController.newsList,
);

// newsRouter.get(
//   "/type",
//   validateApiKey,
//   validateAccessToken,
//   //userAdminAccessControl(["user_management.view"]),
//   adminController.newsController.announcementTypeList,
// );

newsRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.view"]),
  adminValidation.newsValidation.newsDetails,
  adminController.newsController.newsDetails,
);

newsRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  ///userAdminAccessControl(["user_management.delete"]),
  adminValidation.newsValidation.deleteNews,
  adminController.newsController.deleteNews,
);


newsRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(newsFileUpload.single("file")),
  adminValidation.newsValidation.editNews,
  adminController.newsController.editNews,
);

newsRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.addd"]),
  customFileHelper.customFileUpload(newsFileUpload.single("file")),
  adminValidation.newsValidation.addNews,
  adminController.newsController.addNews,
);

export { newsRouter };
