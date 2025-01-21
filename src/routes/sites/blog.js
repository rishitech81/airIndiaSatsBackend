import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const blogRouter = Router();

blogRouter.get("/details", validateApiKey, siteValidation.blogValidation.blogDetails, siteController.blogController.blogDetails);


export { blogRouter };
