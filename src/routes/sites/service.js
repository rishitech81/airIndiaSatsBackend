import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const serviceRouter = Router();

serviceRouter.get(
  "/service/service-list",
  validateApiKey,
  siteController.serviceController.serviceList,
);

export { serviceRouter };
