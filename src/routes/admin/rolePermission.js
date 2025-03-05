import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  serviceFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const rolePermissionRouter = Router();

rolePermissionRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["service.add"]),
  customFileHelper.customFileUpload(serviceFileUpload.single("file")),
  adminValidation.serviceValidation.addService,
  adminController.serviceController.addService,
);

rolePermissionRouter.get(
  "/role/permission-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.list"]),
  adminValidation.rolePermissionValidation.permissionList,
  adminController.rolePermissionController.permissionList,
);

rolePermissionRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["service.view"]),
  adminValidation.serviceValidation.serviceDetails,
  adminController.serviceController.serviceDetails,
);

rolePermissionRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["service.delete"]),
  adminValidation.serviceValidation.deleteService,
  adminController.serviceController.deleteService,
);

rolePermissionRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["service.edit"]),
  customFileHelper.customFileUpload(serviceFileUpload.single("file")),
  adminValidation.serviceValidation.editService,
  adminController.serviceController.editService,
);

export { rolePermissionRouter };
