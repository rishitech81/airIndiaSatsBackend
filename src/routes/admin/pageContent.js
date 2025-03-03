import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  siteFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const pageContentRouter = Router();

pageContentRouter.get(
  "/page/page-content/info",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["page_content.list"]),
  adminValidation.pageContentValidation.getPageContent,
  adminController.pageContentController.getPageContent,
);

pageContentRouter.post(
  "/page/page-content/save/banner",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["page_content.edit"]),
  customFileHelper.customFileUpload(siteFileUpload.single("file")),
  adminValidation.pageContentValidation.savePageBanner,
  adminController.pageContentController.savePageBanner,
);

pageContentRouter.post(
  "/page/page-content/save/about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["page_content.edit"]),
  customFileHelper.customFileUpload(siteFileUpload.single("file")),
  adminValidation.pageContentValidation.savePageAboutText,
  adminController.pageContentController.savePageAboutText,
);

pageContentRouter.post(
  "/page/page-content/save/media-about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["page_content.edit"]),
  customFileHelper.customFileUpload(
    siteFileUpload.fields([
      { name: "file", maxCount: 1 },
      { name: "file_1", maxCount: 1 },
    ]),
  ),
  adminValidation.pageContentValidation.saveMediaAboutText,
  adminController.pageContentController.saveMediaAboutText,
);

pageContentRouter.post(
  "/page/page-content/save/bottom-about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["page_content.edit"]),
  customFileHelper.customFileUpload(
    siteFileUpload.fields([
      { name: "file", maxCount: 1 },
      { name: "file_1", maxCount: 1 },
      { name: "file_2", maxCount: 1 },
      { name: "file_3", maxCount: 1 },
    ]),
  ),
  adminValidation.pageContentValidation.savePageBottomAboutText,
  adminController.pageContentController.savePageBottomAboutText,
);

pageContentRouter.post(
  "/page/page-content/save/contact-us-about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.contact_us.list"]),
  adminValidation.pageContentValidation.saveContactUsAboutText,
  adminController.pageContentController.saveContactUsAboutText,
);

pageContentRouter.post(
  "/page/page-content/save/contact-us-contact-info",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.contact_us.edit"]),
  adminValidation.pageContentValidation.saveContactUsContactInfo,
  adminController.pageContentController.saveContactUsContactInfo,
);

pageContentRouter.post(
  "/page/page-content/save/middle-about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["page_content.edit"]),
  adminValidation.pageContentValidation.savePageMiddleAboutText,
  adminController.pageContentController.savePageMiddleAboutText,
);

pageContentRouter.post(
  "/page/page-content/save/faq-about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.faq.edit"]),
  adminValidation.pageContentValidation.saveFaqAboutText,
  adminController.pageContentController.saveFaqAboutText,
);
pageContentRouter.post(
  "/page/page-content/save/clientele-about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.clientele.edit"]),
  adminValidation.pageContentValidation.saveClienteleAboutText,
  adminController.pageContentController.saveClienteleAboutText,
);
pageContentRouter.post(
  "/page/page-content/save/gallery-about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.gallery.edit"]),
  adminValidation.pageContentValidation.saveGalleryAboutText,
  adminController.pageContentController.saveGalleryAboutText,
);

pageContentRouter.post(
  "/page/page-content/save/career-about-text",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["pages.career.edit"]),
  adminValidation.pageContentValidation.saveCareerAboutText,
  adminController.pageContentController.saveCareerAboutText,
);

export { pageContentRouter };
