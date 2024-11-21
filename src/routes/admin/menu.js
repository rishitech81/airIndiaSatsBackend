import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const menuRouter = Router();

menuRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.list"]),
  adminValidation.menuValidation.addMenu,
  adminController.menuController.addMenu,
);

menuRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.view"]),
  adminController.menuController.menuList,
);

menuRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.view"]),
  adminValidation.menuValidation.menuDetails,
  adminController.menuController.menuDetails,
);

menuRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.delete"]),
  adminValidation.menuValidation.deleteMenu,
  adminController.menuController.deleteMenu,
);

menuRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["user_management.update"]),
  adminValidation.menuValidation.editMenu,
  adminController.menuController.editMenu,
);

export { menuRouter };
