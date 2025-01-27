import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const dashboardRouter = Router();

dashboardRouter.get(
  "/latest-enquiries",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminController.dashboardController.latestEnquiry,
);

dashboardRouter.get(
  "/latest-announcement",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminController.dashboardController.latestAnnouncement,
);

// userRouter.get(
//   "/type",
//   validateApiKey,
//   validateAccessToken,
//   userAdminAccessControl(["user_management.view"]),
//   adminController.user.userType,
// );

// userRouter.get(
//   "/details/:id",
//   validateApiKey,
//   validateAccessToken,
//   userAdminAccessControl(["user_management.view"]),
//   adminValidation.userValidation.userDetails,
//   adminController.user.userDetails,
// );

// userRouter.post(
//   "/delete",
//   validateApiKey,
//   validateAccessToken,
//   userAdminAccessControl(["user_management.delete"]),
//   adminValidation.userValidation.deleteUser,
//   adminController.user.deleteUser,
// );


// userRouter.post(
//   "/edit",
//   validateApiKey,
//   validateAccessToken,
//   userAdminAccessControl(["user_management.update"]),
//   adminValidation.userValidation.editUser,
//   adminController.user.editUser,
// );

// userRouter.post(
//   "/add",
//   validateApiKey,
//   validateAccessToken,
//   userAdminAccessControl(["user_management.addd"]),
//   adminValidation.userValidation.addUser,
//   adminController.user.addUser,
// );

export { dashboardRouter };
