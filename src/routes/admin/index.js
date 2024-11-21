import { Router } from "express";
import { userRouter } from "./user.js";
import { settingRouter } from "./setting.js";
import { authRouter } from "./auth.js";
import { menuRouter } from "./menu.js";

const v1AdminRouter = Router();
// All routes go here
v1AdminRouter.use("/auth", authRouter);
v1AdminRouter.use("/setting", settingRouter);
v1AdminRouter.use("/user", userRouter);
v1AdminRouter.use("/menu", menuRouter);

export { v1AdminRouter };
