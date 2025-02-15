import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  siteFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const settingRouter = Router();

settingRouter.get(
  "/site-info/details",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.view"]),
  adminController.setting.settingDetails,
);

settingRouter.post(
  "/save/site-info",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(siteFileUpload.single("logo")),
  adminValidation.settingValidation.updateSetting,
  adminController.setting.updateSetting,
);

settingRouter.post(
  "/cms/page",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["front_lists.list"]),
  adminValidation.cmsValidation.cmsList,
  adminController.cmsController.cmsList,
);

settingRouter.post(
  "/cms/page/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["front_lists.create"]),
  adminValidation.cmsValidation.cmsAdd,
  adminController.cmsController.cmsAdd,
);

settingRouter.post(
  "/cms/page/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["front_lists.update"]),
  adminValidation.cmsValidation.cmsEdit,
  adminController.cmsController.cmsEdit,
);

settingRouter.post(
  "/cms/page/details",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["front_lists.view"]),
  adminValidation.cmsValidation.cmsDetails,
  adminController.cmsController.cmsDetails,
);

settingRouter.post(
  "/cms/page/status-change",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["front_lists.update"]),
  adminValidation.cmsValidation.cmsStatusChange,
  adminController.cmsController.cmsStatusChange,
);

settingRouter.post(
  "/cms/page/delete",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["front_lists.delete"]),
  adminValidation.cmsValidation.cmsDelete,
  adminController.cmsController.cmsDelete,
);

export { settingRouter };
