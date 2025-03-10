import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const certificateRouter = Router();

certificateRouter.post(
  "/certificate/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.add"]),
  adminValidation.certificateValidation.addCertificate,
  adminController.certificateController.addCertificate,
);

certificateRouter.get(
  "/certificate/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.list"]),
  adminValidation.certificateValidation.certificateList,
  adminController.certificateController.certificateList,
);

certificateRouter.get(
  "/certificate/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.view"]),
  adminValidation.certificateValidation.certificateDetails,
  adminController.certificateController.certificateDetails,
);

certificateRouter.post(
  "/certificate/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.delete"]),
  adminValidation.certificateValidation.deleteCertificate,
  adminController.certificateController.deleteCertificate,
);

certificateRouter.post(
  "/certificate/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["credential.edit"]),
  adminValidation.certificateValidation.editCertificate,
  adminController.certificateController.editCertificate,
);

export { certificateRouter };
