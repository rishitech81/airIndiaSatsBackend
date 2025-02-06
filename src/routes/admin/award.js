import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  awardFileUpload
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const awardRouter = Router();

awardRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.awardValidation.awardList,
  adminController.awardController.awardList,
);

// awardRouter.get(
//   "/type",
//   validateApiKey,
//   validateAccessToken,
//   //userAdminAccessControl(["user_management.view"]),
//   adminController.awardController.announcementTypeList,
// );

awardRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.view"]),
  adminValidation.awardValidation.awardDetails,
  adminController.awardController.awardDetails,
);

awardRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  ///userAdminAccessControl(["user_management.delete"]),
  adminValidation.awardValidation.deleteAward,
  adminController.awardController.deleteAward,
);

awardRouter.post(
  "/delete/image",
  validateApiKey,
  validateAccessToken,
  ///userAdminAccessControl(["user_management.delete"]),
  adminValidation.awardValidation.deleteAwardImage,
  adminController.awardController.deleteAwardImage,
);


awardRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(awardFileUpload.single("file")),
  adminValidation.awardValidation.editAward,
  adminController.awardController.editAward,
);

awardRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.addd"]),
  customFileHelper.customFileUpload(awardFileUpload.single("file")),
  adminValidation.awardValidation.addAward,
  adminController.awardController.addAward,
);

export { awardRouter };
