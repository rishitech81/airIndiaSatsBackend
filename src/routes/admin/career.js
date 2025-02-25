import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  //userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const careerRouter = Router();

careerRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.add"]),
  adminValidation.careerValidation.addJob,
  adminController.careerController.addJob,
);

careerRouter.get(
  "/lists",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.careerValidation.jobList,
  adminController.careerController.jobList,
);

careerRouter.get(
  "/applicant/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.careerValidation.applicantList,
  adminController.careerController.applicantList,
);

careerRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.view"]),
  adminValidation.careerValidation.jobDetails,
  adminController.careerController.jobDetails,
);

careerRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.delete"]),
  adminValidation.careerValidation.deleteJob,
  adminController.careerController.deleteJob,
);

careerRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.update"]),
  adminValidation.careerValidation.editJob,
  adminController.careerController.editJob,
);

careerRouter.post(
  "/applicant/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["service_mangement.update"]),
  adminValidation.careerValidation.applicantStatusUpdate,
  adminController.careerController.applicantStatusUpdate,
);

export { careerRouter };
