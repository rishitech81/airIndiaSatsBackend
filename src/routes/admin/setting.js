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
  userAdminAccessControl(["setting.site_setting.view"]),
  adminController.setting.settingDetails,
);

settingRouter.post(
  "/save/site-info",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.site_setting.edit"]),
  customFileHelper.customFileUpload(siteFileUpload.single("logo")),
  adminValidation.settingValidation.updateSetting,
  adminController.setting.updateSetting,
);

settingRouter.get(
  "/cms/page",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.site_setting.list"]),
  adminValidation.cmsValidation.cmsList,
  adminController.cmsController.cmsList,
);

settingRouter.post(
  "/cms/page/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.site_setting.add"]),
  adminValidation.cmsValidation.cmsAdd,
  adminController.cmsController.cmsAdd,
);

settingRouter.post(
  "/cms/page/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.site_setting.edit"]),
  adminValidation.cmsValidation.cmsEdit,
  adminController.cmsController.cmsEdit,
);

settingRouter.get(
  "/cms/page/details",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.site_setting.view"]),
  adminValidation.cmsValidation.cmsDetails,
  adminController.cmsController.cmsDetails,
);

settingRouter.post(
  "/cms/page/status-change",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.site_setting.edit"]),
  adminValidation.cmsValidation.cmsStatusChange,
  adminController.cmsController.cmsStatusChange,
);

settingRouter.post(
  "/cms/page/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.site_setting.delete"]),
  adminValidation.cmsValidation.cmsDelete,
  adminController.cmsController.cmsDelete,
);

export { settingRouter };
