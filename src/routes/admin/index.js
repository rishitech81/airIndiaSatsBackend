import { Router } from "express";
import { userRouter } from "./user.js";
import { settingRouter } from "./setting.js";

const v1AdminRouter = Router();
// All routes go here
v1AdminRouter.use("/setting", settingRouter);
// v1AdminRouter.use("/", userRouter);
v1AdminRouter.use("/user", userRouter);

export { v1AdminRouter };
