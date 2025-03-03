import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  memberFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const teamRouter = Router();

teamRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["team.add"]),
  customFileHelper.customFileUpload(memberFileUpload.single("file")),
  adminValidation.teamValidation.addTeam,
  adminController.teamController.addTeam,
);

teamRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["team.list"]),
  adminValidation.teamValidation.teamList,
  adminController.teamController.teamList,
);

teamRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["team.view"]),
  adminValidation.teamValidation.teamDetails,
  adminController.teamController.teamDetails,
);

teamRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["team.delete"]),
  adminValidation.teamValidation.deleteTeam,
  adminController.teamController.deleteTeam,
);

teamRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["team.edit"]),
  customFileHelper.customFileUpload(memberFileUpload.single("file")),
  adminValidation.teamValidation.editTeam,
  adminController.teamController.editTeam,
);

export { teamRouter };
