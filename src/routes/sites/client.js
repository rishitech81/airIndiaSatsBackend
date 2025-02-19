import { Router } from "express";
import { siteController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";

const clientRouter = Router();

clientRouter.get(
  "/client/clientele/info",
  validateApiKey,
  siteController.clientController.clienteleInfo,
);
clientRouter.get("/client/clientele", validateApiKey, siteController.clientController.clientList);

export { clientRouter };
