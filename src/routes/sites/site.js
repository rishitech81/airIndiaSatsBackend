import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const siteRouter = Router();

siteRouter.get(
  "/contact-purpose/list",
  validateApiKey,
  siteController.cmsController.contactPurposeList,
);

siteRouter.post(
  "/contact-us",
  validateApiKey,
  siteValidation.cmsValidation.contact,
  siteController.cmsController.contact,
);

siteRouter.get("/country/list", validateApiKey, siteController.cmsController.countryList);

siteRouter.get(
  "/qualification/list",
  validateApiKey,
  siteController.homeController.qualificationList,
);

siteRouter.get("/site-info", validateApiKey, siteController.homeController.siteInfo);

siteRouter.get(
  "/download/file",
  siteValidation.downloadValidation.fileDownload,
  siteController.downloadController.fileDownload,
);

siteRouter.post(
  "/user-activity",
  validateApiKey,
  siteValidation.logValidation.logUserActivity,
  siteController.logController.logUserActivity,
);

siteRouter.get(
  "/page/:page",
  validateApiKey,
  siteValidation.cmsValidation.customPage,
  siteController.cmsController.customPage,
);
siteRouter.get("/:page", validateApiKey, siteController.cmsController.cms);

export { siteRouter };
