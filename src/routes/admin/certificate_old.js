import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  //imageUpload,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const certificateRouter = Router();

certificateRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //customFileHelper.customFileUpload(imageUpload.single("poster_image")),
  userAdminAccessControl(["certificate_mangement.add"]),
  adminValidation.certificateValidation.addCertificate,
  adminController.certificateController.addCertificate,
);

certificateRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["certificate_mangement.view"]),
  adminController.certificateController.certificateList,
);

certificateRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["certificate_mangement.view"]),
  adminValidation.certificateValidation.certificateDetails,
  adminController.certificateController.certificateDetails,
);

certificateRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["certificate_mangement.delete"]),
  adminValidation.certificateValidation.deleteCertificate,
  adminController.certificateController.deleteCertificate,
);

certificateRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["certificate_mangement.update"]),
  adminValidation.certificateValidation.editCertificate,
  adminController.certificateController.editCertificate,
);

export { certificateRouter };
