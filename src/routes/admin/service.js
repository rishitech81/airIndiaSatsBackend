import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  //userAdminAccessControl,
  serviceFileUpload
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const serviceRouter = Router();

serviceRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.add"]),
  customFileHelper.customFileUpload(serviceFileUpload.single("file")),
  adminValidation.serviceValidation.addService,
  adminController.serviceController.addService,
);

serviceRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.serviceValidation.serviceList,
  adminController.serviceController.serviceList,
);

serviceRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.serviceValidation.serviceDetails,
  adminController.serviceController.serviceDetails,
);

serviceRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.delete"]),
  adminValidation.serviceValidation.deleteService,
  adminController.serviceController.deleteService,
);

serviceRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.update"]),
  customFileHelper.customFileUpload(serviceFileUpload.single("file")),
  adminValidation.serviceValidation.editService,
  adminController.serviceController.editService,
);

export { serviceRouter };
