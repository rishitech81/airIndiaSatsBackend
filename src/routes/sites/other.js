import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const otherRouter = Router();

otherRouter.get("/gallery/list", validateApiKey, siteController.galleryController.galleryList);
otherRouter.get(
  "/gallery/detail/:id",
  validateApiKey,
  siteValidation.galleryValidation.galleryDetails,
  siteController.galleryController.galleryDetails,
);
otherRouter.get("/success-story/list", validateApiKey, siteController.blogController.blogList);
otherRouter.get(
  "/success-story/detail/:id",
  validateApiKey,
  siteValidation.blogValidation.blogDetails,
  siteController.blogController.blogDetails,
);
otherRouter.get(
  "/tender/category-list",
  validateApiKey,
  siteController.tenderController.tenderCategoryList,
);
otherRouter.get(
  "/tender/list",
  validateApiKey,
  siteValidation.otherValidation.tenderList,
  siteController.tenderController.tenderList,
);
export { otherRouter };
