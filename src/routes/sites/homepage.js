import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const homeRouter = Router();

homeRouter.get("/landing", validateApiKey, siteController.homeController.home);
homeRouter.get("/service", validateApiKey, siteController.homeController.homeServices);
homeRouter.get("/awards", validateApiKey, siteController.homeController.homeAwards);

export { homeRouter };
