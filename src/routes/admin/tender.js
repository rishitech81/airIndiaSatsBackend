import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  //userAdminAccessControl,
  tenderFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const tenderRouter = Router();

tenderRouter.get(
  "/category/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.tenderValidation.tenderCategoryList,
  adminController.tenderController.tenderCategoryList,
);

tenderRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.add"]),
  customFileHelper.customFileUpload(
    tenderFileUpload.fields([
      { name: "file", maxCount: 1 },
      { name: "file_co", maxCount: 1 },
    ]),
  ),
  adminValidation.tenderValidation.addTender,
  adminController.tenderController.addTender,
);

tenderRouter.get(
  "/tender-list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.tenderValidation.tenderList,
  adminController.tenderController.tenderList,
);

tenderRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.tenderValidation.tenderDetails,
  adminController.tenderController.tenderDetails,
);

tenderRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.delete"]),
  adminValidation.tenderValidation.deleteTender,
  adminController.tenderController.deleteTender,
);

tenderRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.update"]),
  tenderFileUpload.fields([
    { name: "file", maxCount: 1 },
    { name: "file_co", maxCount: 1 },
  ]),
  adminValidation.tenderValidation.editTender,
  adminController.tenderController.editTender,
);

export { tenderRouter };
