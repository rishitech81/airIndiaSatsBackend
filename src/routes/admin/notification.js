import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import { adminValidation } from "../../validations/index.js";
import { validateAccessToken, validateApiKey } from "../../middleware/index.js";

const notificationRouter = Router();

notificationRouter.get(
  "/notification/list",
  validateApiKey,
  validateAccessToken,
  adminValidation.notificationValidation.notificationList,
  adminController.notificationController.notificationList,
);

notificationRouter.post(
  "/notification/mark-read",
  validateApiKey,
  validateAccessToken,
  adminValidation.notificationValidation.markReadNotification,
  adminController.notificationController.markReadNotification,
);

notificationRouter.post(
  "/notification/mark-read-all",
  validateApiKey,
  validateAccessToken,
  adminController.notificationController.markAllReadNotification,
);

export { notificationRouter };
