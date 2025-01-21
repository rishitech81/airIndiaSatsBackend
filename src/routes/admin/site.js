import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const siteRouter = Router();

siteRouter.get(
  "/announcement-type",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.list"]),
  adminController.dashboardController.announcementTypeList,
);

export { siteRouter };
