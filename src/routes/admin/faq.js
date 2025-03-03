import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const faqRouter = Router();

faqRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.list"]),
  adminValidation.faqValidation.faqList,
  adminController.faqController.faqList,
);

faqRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.view"]),
  adminValidation.faqValidation.faqDetails,
  adminController.faqController.faqDetails,
);

faqRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.delete"]),
  adminValidation.faqValidation.deleteFaq,
  adminController.faqController.deleteFaq,
);

faqRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.edit"]),
  adminValidation.faqValidation.editFaq,
  adminController.faqController.editFaq,
);

faqRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.add"]),
  adminValidation.faqValidation.addFaq,
  adminController.faqController.addFaq,
);

faqRouter.get(
  "/category/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.list"]),
  adminValidation.faqCategoryValidation.faqCategoryList,
  adminController.faqCategoryController.faqCategoryList,
);

faqRouter.get(
  "/category/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.view"]),
  adminValidation.faqCategoryValidation.faqCategoryDetails,
  adminController.faqCategoryController.faqCategoryDetails,
);

faqRouter.post(
  "/category/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.delete"]),
  adminValidation.faqCategoryValidation.deleteFaqCategory,
  adminController.faqCategoryController.deleteFaqCategory,
);

faqRouter.post(
  "/category/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.edit"]),
  adminValidation.faqCategoryValidation.editFaqCategory,
  adminController.faqCategoryController.editFaqCategory,
);

faqRouter.post(
  "/category/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["setting.faq.add"]),
  adminValidation.faqCategoryValidation.addFaqCategory,
  adminController.faqCategoryController.addFaqCategory,
);

export { faqRouter };
