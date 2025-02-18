import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const aboutRouter = Router();

aboutRouter.get("/about-us", validateApiKey, siteController.aboutController.about);
aboutRouter.get("/teams", validateApiKey, siteController.aboutController.team);
aboutRouter.get("/partners", validateApiKey, siteController.aboutController.partner);
aboutRouter.get("/more-about-us", validateApiKey, siteController.aboutController.moreAbout);
aboutRouter.get("/clients", validateApiKey, siteController.aboutController.clients);
aboutRouter.get("/client-reviews", validateApiKey, siteController.aboutController.clientReview);

export { aboutRouter };
