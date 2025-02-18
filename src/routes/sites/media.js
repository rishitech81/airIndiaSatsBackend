import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const mediaRouter = Router();

mediaRouter.get("/media/award/list", validateApiKey, siteController.mediaController.awardList);
mediaRouter.get(
  "/media/award/detail/:id",
  validateApiKey,
  siteValidation.mediaValidation.awardDetails,
  siteController.mediaController.awardDetails,
);

export { mediaRouter };
