import { Router } from "express";
import { adminController } from "../../controllers/index.js";
import { validateApiKey } from "../../middleware/index.js";
import { adminValidation } from "../../validations/index.js";

const authRouter = Router();

authRouter.post(
  "/login",
  validateApiKey,
  adminValidation.authValidation.userLogin,
  adminController.authController.login,
);

export { authRouter };
