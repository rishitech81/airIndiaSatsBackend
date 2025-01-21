import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const homeRouter = Router();

homeRouter.get("/landing", validateApiKey, siteController.homeController.home);
homeRouter.get("/service", validateApiKey, siteController.homeController.homeServices);
homeRouter.get("/awards", validateApiKey, siteController.homeController.homeAwards);
homeRouter.get("/blog", validateApiKey, siteController.homeController.homeBlog);
homeRouter.get("/news-event", validateApiKey, siteController.homeController.newsEvent);
homeRouter.get("/our-story", validateApiKey, siteController.homeController.newsGallery);

export { homeRouter };
