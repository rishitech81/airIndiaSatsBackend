import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey, accessTokenIfAny } from "../../middleware/index.js";
import { siteValidation } from "../../validations/index.js";

const contactRouter = Router();

contactRouter.get("/details", validateApiKey, siteController.contactController.contact);

export { contactRouter };
