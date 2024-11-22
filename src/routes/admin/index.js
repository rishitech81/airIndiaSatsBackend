import { Router } from "express";
import { userRouter } from "./user.js";
import { settingRouter } from "./setting.js";
import { authRouter } from "./auth.js";
import { menuRouter } from "./menu.js";
import { serviceRouter } from "./service.js";

const v1AdminRouter = Router();
// All routes go here
v1AdminRouter.use("/auth", authRouter);
v1AdminRouter.use("/setting", settingRouter);
v1AdminRouter.use("/user", userRouter);
v1AdminRouter.use("/menu", menuRouter);
v1AdminRouter.use("/service", serviceRouter);

export { v1AdminRouter };
