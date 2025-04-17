import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  siteFileUpload,
  customPageFileUpload,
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
  userAdminAccessControl(["setting.static_page.list"]),
  adminValidation.cmsValidation.cmsList,
  adminController.cmsController.cmsList,
);

settingRouter.post(
  "/cms/page/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.add"]),
  adminValidation.cmsValidation.cmsAdd,
  adminController.cmsController.cmsAdd,
);

settingRouter.post(
  "/cms/page/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.edit"]),
  adminValidation.cmsValidation.cmsEdit,
  adminController.cmsController.cmsEdit,
);

settingRouter.get(
  "/cms/page/details",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.view"]),
  adminValidation.cmsValidation.cmsDetails,
  adminController.cmsController.cmsDetails,
);

settingRouter.post(
  "/cms/page/status-change",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.edit"]),
  adminValidation.cmsValidation.cmsStatusChange,
  adminController.cmsController.cmsStatusChange,
);

settingRouter.post(
  "/cms/page/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.delete"]),
  adminValidation.cmsValidation.cmsDelete,
  adminController.cmsController.cmsDelete,
);

settingRouter.get(
  "/cms/custom-page",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.list"]),
  adminValidation.customPageValidation.cmsList,
  adminController.customPageController.cmsList,
);

settingRouter.post(
  "/cms/custom-page/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.add"]),
  customFileHelper.customFileUpload(
    customPageFileUpload.fields([
      { name: "file", maxCount: 1 },
      { name: "blone_file_rec", maxCount: 1 },
      { name: "blone_file_sqa_up", maxCount: 1 },
      { name: "blone_file_sqa_dn", maxCount: 1 },
      { name: "bltwo_strip_file", maxCount: 1 },
      { name: "blfour_file", maxCount: 1 },
    ]),
  ),
  adminValidation.customPageValidation.cmsAdd,
  adminController.customPageController.cmsAdd,
);

settingRouter.post(
  "/cms/custom-page/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.edit"]),
  customFileHelper.customFileUpload(
    customPageFileUpload.fields([
      { name: "file", maxCount: 1 },
      { name: "blone_file_rec", maxCount: 1 },
      { name: "blone_file_sqa_up", maxCount: 1 },
      { name: "blone_file_sqa_dn", maxCount: 1 },
      { name: "bltwo_strip_file", maxCount: 1 },
      { name: "blfour_file", maxCount: 1 },
    ]),
  ),
  adminValidation.customPageValidation.cmsEdit,
  adminController.customPageController.cmsEdit,
);

settingRouter.get(
  "/cms/custom-page/details",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.view"]),
  adminValidation.customPageValidation.cmsDetails,
  adminController.customPageController.cmsDetails,
);

settingRouter.post(
  "/cms/custom-page/status-change",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.edit"]),
  adminValidation.customPageValidation.cmsStatusChange,
  adminController.customPageController.cmsStatusChange,
);

settingRouter.post(
  "/cms/custom-page/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.static_page.delete"]),
  adminValidation.customPageValidation.cmsDelete,
  adminController.customPageController.cmsDelete,
);

export { settingRouter };
