import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  credentialFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const credentialRouter = Router();

credentialRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.list"]),
  adminValidation.credentialValidation.credentialList,
  adminController.credentialController.credentialList,
);

credentialRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.view"]),
  adminValidation.credentialValidation.credentialDetails,
  adminController.credentialController.credentialDetails,
);

credentialRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.delete"]),
  adminValidation.credentialValidation.deleteCredential,
  adminController.credentialController.deleteCredential,
);

credentialRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.edit"]),
  customFileHelper.customFileUpload(credentialFileUpload.single("file")),
  adminValidation.credentialValidation.editCredential,
  adminController.credentialController.editCredential,
);

credentialRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.add"]),
  customFileHelper.customFileUpload(credentialFileUpload.single("file")),
  adminValidation.credentialValidation.addCredential,
  adminController.credentialController.addCredential,
);

credentialRouter.get(
  "/category/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.list"]),
  adminValidation.credentialCategoryValidation.credentialCategoryList,
  adminController.credentialCategoryController.credentialCategoryList,
);

credentialRouter.get(
  "/category/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.view"]),
  adminValidation.credentialCategoryValidation.credentialCategoryDetails,
  adminController.credentialCategoryController.credentialCategoryDetails,
);

credentialRouter.post(
  "/category/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.delete"]),
  adminValidation.credentialCategoryValidation.deleteCredentialCategory,
  adminController.credentialCategoryController.deleteCredentialCategory,
);

credentialRouter.post(
  "/category/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.edit"]),
  adminValidation.credentialCategoryValidation.editCredentialCategory,
  adminController.credentialCategoryController.editCredentialCategory,
);

credentialRouter.post(
  "/category/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.add"]),
  adminValidation.credentialCategoryValidation.addCredentialCategory,
  adminController.credentialCategoryController.addCredentialCategory,
);

export { credentialRouter };
