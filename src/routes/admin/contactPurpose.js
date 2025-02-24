import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  //userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const contactPurposeRouter = Router();

contactPurposeRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.add"]),
  adminValidation.contactPurposeValidation.addContactPurpose,
  adminController.contactPurposeController.addContactPurpose,
);

contactPurposeRouter.get(
  "/lists",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.contactPurposeValidation.contactPurposeList,
  adminController.contactPurposeController.contactPurposeList,
);

contactPurposeRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.contactPurposeValidation.contactPurposeDetails,
  adminController.contactPurposeController.contactPurposeDetails,
);

contactPurposeRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.delete"]),
  adminValidation.contactPurposeValidation.deleteContactPurpose,
  adminController.contactPurposeController.deleteContactPurpose,
);

contactPurposeRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.update"]),
  adminValidation.contactPurposeValidation.editContactPurpose,
  adminController.contactPurposeController.editContactPurpose,
);

export { contactPurposeRouter };
