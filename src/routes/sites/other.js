import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, careerFileUpload } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const otherRouter = Router();

otherRouter.get("/gallery/info", validateApiKey, siteController.galleryController.galleryInfo);
otherRouter.get("/gallery/list", validateApiKey, siteController.galleryController.galleryList);
otherRouter.get(
  "/gallery/detail/:id",
  validateApiKey,
  siteValidation.galleryValidation.galleryDetails,
  siteController.galleryController.galleryDetails,
);
otherRouter.get(
  "/success-story/info",
  validateApiKey,
  siteController.blogController.successStoryInfo,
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
otherRouter.get("/tender/info", validateApiKey, siteController.tenderController.tenderInfo);
otherRouter.get(
  "/tender/list",
  validateApiKey,
  siteValidation.otherValidation.tenderList,
  siteController.tenderController.tenderList,
);
otherRouter.get(
  "/career/experience-list",
  validateApiKey,
  siteController.careerController.experienceLevelList,
);
otherRouter.get("/career/info", validateApiKey, siteController.careerController.careerInfo);
otherRouter.get(
  "/career/list",
  validateApiKey,
  siteValidation.otherValidation.careerList,
  siteController.careerController.careerList,
);
otherRouter.get(
  "/career/detail/:id",
  validateApiKey,
  siteValidation.otherValidation.careerDetails,
  siteController.careerController.careerDetails,
);

otherRouter.post(
  "/career/save/application",
  validateApiKey,
  customFileHelper.customFileUpload(careerFileUpload.single("file")),
  siteValidation.otherValidation.saveApplication,
  siteController.careerController.saveApplication,
);

otherRouter.get(
  "/credentials/info",
  validateApiKey,
  siteController.credentailController.credentialInfo,
);
otherRouter.get(
  "/credentials/list",
  validateApiKey,
  siteController.credentailController.credentailList,
);
export { otherRouter };
