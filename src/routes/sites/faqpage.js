import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const faqRouter = Router();

faqRouter.get("/faq/info", validateApiKey, siteController.faqController.faqInfo);
faqRouter.get(
  "/faq-list",
  validateApiKey,
  siteValidation.faqValidation.faqList,
  siteController.faqController.faq,
);
faqRouter.get(
  "/list/page-wise",
  validateApiKey,
  siteValidation.faqValidation.faqListByPage,
  siteController.faqController.faqListByPage,
);
faqRouter.get("/category-list", validateApiKey, siteController.faqController.faqCategoryList);

export { faqRouter };
