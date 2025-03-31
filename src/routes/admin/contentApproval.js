import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import { adminValidation } from "../../validations/index.js";
import { validateAccessToken, validateApiKey } from "../../middleware/index.js";

const contentApprovalRouter = Router();

contentApprovalRouter.get(
  "/content-approval/list",
  validateApiKey,
  validateAccessToken,
  adminValidation.contentApprovalValidation.contentApprovalList,
  adminController.contentApprovalController.contentApprovalList,
);

contentApprovalRouter.get(
  "/activity/list",
  validateApiKey,
  validateAccessToken,
  adminValidation.activityLogValidation.activityLogList,
  adminController.activityLogController.activityLogList,
);

contentApprovalRouter.post(
  "/content-approval/change-request-status",
  validateApiKey,
  validateAccessToken,
  adminValidation.contentApprovalValidation.contentApproveReject,
  adminController.contentApprovalController.contentApproveReject,
);

contentApprovalRouter.get(
  "/content-approval/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["credential.view"]),
  adminValidation.contentApprovalValidation.contentDetails,
  adminController.contentApprovalController.contentDetails,
);

export { contentApprovalRouter };
