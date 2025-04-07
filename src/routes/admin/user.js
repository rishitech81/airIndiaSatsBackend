import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  userImageUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const userRouter = Router();

userRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.userValidation.userList,
  adminController.user.userList,
);

userRouter.get(
  "/type",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.view"]),
  adminController.user.userType,
);

userRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.view"]),
  adminValidation.userValidation.userDetails,
  adminController.user.userDetails,
);

userRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.delete"]),
  adminValidation.userValidation.deleteUser,
  adminController.user.deleteUser,
);

userRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(userImageUpload.single("file")),
  adminValidation.userValidation.editUser,
  adminController.user.editUser,
);

userRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.addd"]),
  customFileHelper.customFileUpload(userImageUpload.single("file")),
  adminValidation.userValidation.addUser,
  adminController.user.addUser,
);

userRouter.get(
  "/my-profile/details",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.view"]),
  adminController.myProfileController.profileDetails,
);

userRouter.post(
  "/delete/profile-image",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.delete"]),
  adminValidation.myProfileValidation.deleteProfileImage,
  adminController.myProfileController.deleteProfileImage,
);

userRouter.post(
  "/edit/my-profile",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(userImageUpload.single("file")),
  adminValidation.myProfileValidation.editProfile,
  adminController.myProfileController.editProfile,
);

userRouter.post(
  "/change-password",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  adminValidation.myProfileValidation.changePassword,
  adminController.myProfileController.changePassword,
);

userRouter.post(
  "/logout",
  validateApiKey,
  validateAccessToken,
  adminController.myProfileController.logout,
);

userRouter.get("/menu", validateApiKey, validateAccessToken, adminController.user.userMenu);

export { userRouter };
