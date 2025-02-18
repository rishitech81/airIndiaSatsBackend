import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";

const contactRouter = Router();

contactRouter.get("/details", validateApiKey, siteController.contactController.contact);

export { contactRouter };
