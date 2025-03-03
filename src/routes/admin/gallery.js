import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  galleryFileUpload,
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const galleryRouter = Router();

galleryRouter.post(
  "/gallery/add",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["gallery.add"]),
  customFileHelper.customFileUpload(galleryFileUpload.single("file")),
  adminValidation.galleryValidation.addGallery,
  adminController.galleryController.addGallery,
);

galleryRouter.get(
  "/gallery/list",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["gallery.list"]),
  adminValidation.galleryValidation.galleryList,
  adminController.galleryController.galleryList,
);

galleryRouter.get(
  "/gallery/details/:id",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["gallery.view"]),
  adminValidation.galleryValidation.galleryDetails,
  adminController.galleryController.galleryDetails,
);

galleryRouter.post(
  "/gallery/delete",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["gallery.delete"]),
  adminValidation.galleryValidation.deleteGallery,
  adminController.galleryController.deleteGallery,
);

galleryRouter.post(
  "/gallery/edit",
  validateApiKey,
  validateAccessToken,
  userAdminAccessControl(["gallery.edit"]),
  customFileHelper.customFileUpload(galleryFileUpload.single("file")),
  adminValidation.galleryValidation.editGallery,
  adminController.galleryController.editGallery,
);

export { galleryRouter };
