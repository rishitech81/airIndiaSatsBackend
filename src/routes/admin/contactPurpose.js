import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const contactPurposeRouter = Router();

contactPurposeRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.contact_purpose.add"]),
  adminValidation.contactPurposeValidation.addContactPurpose,
  adminController.contactPurposeController.addContactPurpose,
);

contactPurposeRouter.get(
  "/lists",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.contact_purpose.list"]),
  adminValidation.contactPurposeValidation.contactPurposeList,
  adminController.contactPurposeController.contactPurposeList,
);

contactPurposeRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.contact_purpose.view"]),
  adminValidation.contactPurposeValidation.contactPurposeDetails,
  adminController.contactPurposeController.contactPurposeDetails,
);

contactPurposeRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.contact_purpose.delete"]),
  adminValidation.contactPurposeValidation.deleteContactPurpose,
  adminController.contactPurposeController.deleteContactPurpose,
);

contactPurposeRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.contact_purpose.edit"]),
  adminValidation.contactPurposeValidation.editContactPurpose,
  adminController.contactPurposeController.editContactPurpose,
);

export { contactPurposeRouter };
