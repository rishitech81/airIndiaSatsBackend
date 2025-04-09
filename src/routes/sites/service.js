import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const serviceRouter = Router();

serviceRouter.get("/service/info", validateApiKey, siteController.serviceController.serviceInfo);
serviceRouter.get(
  "/service/service-list",
  validateApiKey,
  siteController.serviceController.serviceList,
);
serviceRouter.get(
  "/service/detail/:id",
  validateApiKey,
  siteValidation.serviceValidation.serviceDetails,
  siteController.serviceController.serviceDetails,
);

export { serviceRouter };
