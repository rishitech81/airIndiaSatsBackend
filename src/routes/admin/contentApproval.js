import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import { adminValidation } from "../../validations/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";

const contentApprovalRouter = Router();

contentApprovalRouter.get(
  "/content-approval/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["content_approval.list"]),
  adminValidation.contentApprovalValidation.contentApprovalList,
  adminController.contentApprovalController.contentApprovalList,
);

contentApprovalRouter.get(
  "/activity/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["activity_log.list"]),
  adminValidation.activityLogValidation.activityLogList,
  adminController.activityLogController.activityLogList,
);

contentApprovalRouter.post(
  "/content-approval/change-request-status",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["content_approval.edit"]),
  adminValidation.contentApprovalValidation.contentApproveReject,
  adminController.contentApprovalController.contentApproveReject,
);

contentApprovalRouter.get(
  "/content-approval/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["content_approval.view"]),
  adminValidation.contentApprovalValidation.contentDetails,
  adminController.contentApprovalController.contentDetails,
);

contentApprovalRouter.get(
  "/activity/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["activity_log.view"]),
  adminValidation.activityLogValidation.activityDetails,
  adminController.activityLogController.activityDetails,
);

export { contentApprovalRouter };
