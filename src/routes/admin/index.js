import { Router } from "express";
import { userRouter } from "./user.js";

const v1AdminRouter = Router();
// All routes go here
v1AdminRouter.use("/", userRouter);
v1AdminRouter.use("/user", userRouter);

export { v1AdminRouter };
