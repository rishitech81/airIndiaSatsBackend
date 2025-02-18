import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";

const serviceRouter = Router();

serviceRouter.get(
  "/service/service-list",
  validateApiKey,
  siteController.serviceController.serviceList,
);

export { serviceRouter };
