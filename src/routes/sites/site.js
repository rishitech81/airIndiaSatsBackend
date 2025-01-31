import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny, validateAccessToken } from "../../middleware/index.js";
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

siteRouter.get(
  "/country/list",
  validateApiKey,
  siteController.cmsController.countryList,
);

siteRouter.get(
  "/site-info",
  validateApiKey,
  siteController.homeController.siteInfo,
);

siteRouter.get(
  "/download/file",
  siteValidation.downloadValidation.fileDownload,
  siteController.downloadController.fileDownload,
);

siteRouter.get("/:page", validateApiKey, siteController.cmsController.cms);

export { siteRouter };
