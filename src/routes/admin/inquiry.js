import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  //userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const inquiryRouter = Router();

inquiryRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.inquiryValidation.inquiryList,
  adminController.inquiryController.inquiryList,
);

inquiryRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.inquiryValidation.inquiryDetails,
  adminController.inquiryController.inquiryDetails,
);

inquiryRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.delete"]),
  adminValidation.inquiryValidation.deleteInquiry,
  adminController.inquiryController.deleteInquiry,
);

inquiryRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.update"]),
  adminValidation.inquiryValidation.editInquiry,
  adminController.inquiryController.editInquiry,
);

export { inquiryRouter };
