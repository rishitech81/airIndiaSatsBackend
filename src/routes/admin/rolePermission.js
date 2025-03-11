import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const rolePermissionRouter = Router();

rolePermissionRouter.get(
  "/role/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.list"]),
  adminValidation.roleValidation.roleList,
  adminController.roleController.roleList,
);

rolePermissionRouter.get(
  "/role/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.view"]),
  adminValidation.roleValidation.roleDetails,
  adminController.roleController.roleDetails,
);

rolePermissionRouter.post(
  "/role/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.delete"]),
  adminValidation.roleValidation.deleteRole,
  adminController.roleController.deleteRole,
);

rolePermissionRouter.post(
  "/role/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.add"]),
  adminValidation.roleValidation.addRole,
  adminController.roleController.addRole,
);

rolePermissionRouter.post(
  "/role/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.edit"]),
  adminValidation.roleValidation.editRole,
  adminController.roleController.editRole,
);

rolePermissionRouter.get(
  "/role-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.list"]),
  adminValidation.rolePermissionValidation.roleList,
  adminController.rolePermissionController.roleList,
);

rolePermissionRouter.get(
  "/role/permission-list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.list"]),
  adminValidation.rolePermissionValidation.permissionList,
  adminController.rolePermissionController.permissionList,
);

rolePermissionRouter.post(
  "/role/permission-edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.role_permission.edit"]),
  adminValidation.rolePermissionValidation.editPermission,
  adminController.rolePermissionController.editPermission,
);

rolePermissionRouter.post(
  "/role-permission/check",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["setting.role_permission.edit"]),
  //adminValidation.rolePermissionValidation.editPermission,
  adminController.rolePermissionController.checkPermission,
);

export { rolePermissionRouter };
