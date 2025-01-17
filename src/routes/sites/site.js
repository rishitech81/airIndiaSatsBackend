import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny, validateAccessToken } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const siteRouter = Router();

siteRouter.post(
  "/contact-us",
  validateApiKey,
  accessTokenIfAny,
  siteValidation.cmsValidation.contact,
  siteController.cmsController.contact,
);

siteRouter.get("/:page", validateApiKey, siteController.cmsController.cms);

siteRouter.get(
  "/download/file",
  siteValidation.downloadValidation.fileDownload,
  siteController.downloadController.fileDownload,
);

export { siteRouter };
