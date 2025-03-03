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

authRouter.post(
  "/send-verification-code",
  validateApiKey,
  adminValidation.authValidation.sendVerificationCodeToEmail,
  adminController.authController.sendVerificationCodeToEmail,
);

authRouter.post(
  "/verify-reset-code",
  validateApiKey,
  adminValidation.authValidation.checkVerificationCode,
  adminController.authController.checkVerificationCode,
);

authRouter.post(
  "/reset-password",
  validateApiKey,
  adminValidation.authValidation.settingPassword,
  adminController.authController.settingPassword,
);

authRouter.post(
  "/resend/login/verification-code",
  validateApiKey,
  adminValidation.authValidation.sendVerificationCodeForLogin,
  adminController.authController.sendVerificationCodeForLogin,
);

authRouter.post(
  "/verify/login-otp",
  validateApiKey,
  adminValidation.authValidation.verifyLogin,
  adminController.authController.verifyLogin,
);

export { authRouter };
