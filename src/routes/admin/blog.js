import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import {
  validateAccessToken,
  validateApiKey,
  userAdminAccessControl,
  blogFileUpload
} from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";
import { customFileHelper } from "../../helpers/index.js";

const blogRouter = Router();

blogRouter.get(
  "/list",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.list"]),
  adminValidation.blogValidation.blogList,
  adminController.blogController.blogList,
);

blogRouter.get(
  "/details/:id",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.view"]),
  adminValidation.blogValidation.blogDetails,
  adminController.blogController.blogDetails,
);

blogRouter.post(
  "/delete",
  validateApiKey,
  validateAccessToken,
  ///userAdminAccessControl(["user_management.delete"]),
  adminValidation.blogValidation.deleteBlog,
  adminController.blogController.deleteBlog,
);

blogRouter.post(
  "/edit",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.update"]),
  customFileHelper.customFileUpload(blogFileUpload.single("file")),
  adminValidation.blogValidation.editBlog,
  adminController.blogController.editBlog,
);

blogRouter.post(
  "/add",
  validateApiKey,
  validateAccessToken,
  //userAdminAccessControl(["user_management.addd"]),
  customFileHelper.customFileUpload(blogFileUpload.single("file")),
  adminValidation.blogValidation.addBlog,
  adminController.blogController.addBlog,
);

export { blogRouter };
