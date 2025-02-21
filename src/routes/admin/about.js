import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  homeFileUpload,
  careerFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const aboutRouter = Router();

aboutRouter.get(
  "/about/page",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  //adminValidation.homeValidation.sectionDetails1,
  adminController.aboutController.aboutUs,
);

export { aboutRouter };
