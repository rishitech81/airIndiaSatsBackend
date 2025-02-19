import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const mediaRouter = Router();

mediaRouter.get("/media/award", validateApiKey, siteController.mediaController.awardInfo);
mediaRouter.get("/media/award/list", validateApiKey, siteController.mediaController.awardList);
mediaRouter.get(
  "/media/award/detail/:id",
  validateApiKey,
  siteValidation.mediaValidation.awardDetails,
  siteController.mediaController.awardDetails,
);
mediaRouter.get("/media/news-event", validateApiKey, siteController.mediaController.newsEventInfo);
mediaRouter.get(
  "/media/news-event/list",
  validateApiKey,
  siteController.mediaController.newsEventList,
);
mediaRouter.get(
  "/media/news-event/detail/:id",
  validateApiKey,
  siteValidation.mediaValidation.newsEventDetails,
  siteController.mediaController.newsEventDetails,
);

export { mediaRouter };
