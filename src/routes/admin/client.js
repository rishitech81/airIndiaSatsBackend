import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  //userAdminAccessControl,
  clientFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const clientRouter = Router();

clientRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.add"]),
  customFileHelper.customFileUpload(clientFileUpload.single("file")),
  adminValidation.clientValidation.addClient,
  adminController.clientController.addClient,
);

clientRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.clientValidation.clientList,
  adminController.clientController.clientList,
);

clientRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.clientValidation.clientDetails,
  adminController.clientController.clientDetails,
);

clientRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.delete"]),
  adminValidation.clientValidation.deleteClient,
  adminController.clientController.deleteClient,
);

clientRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.update"]),
  customFileHelper.customFileUpload(clientFileUpload.single("file")),
  adminValidation.clientValidation.editClient,
  adminController.clientController.editClient,
);

export { clientRouter };
