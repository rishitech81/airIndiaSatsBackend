import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const settingRouter = Router();

settingRouter.get(
  "/details",
  // validateApiKey,
  // validateAccessToken,
  // userAdminAccessControl(["user_management.view"]),
  adminController.setting.settingDetails,
);

settingRouter.post(
  "/update",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.update"]),
  adminValidation.settingValidation.updateSetting,
  adminController.setting.updateSetting,
);

export { settingRouter };
