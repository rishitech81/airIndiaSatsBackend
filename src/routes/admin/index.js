import { Router } from "express";
import { userRouter } from "./user.js";
import { settingRouter } from "./setting.js";
import { authRouter } from "./auth.js";
import { menuRouter } from "./menu.js";
import { serviceRouter } from "./service.js";
import { certificateRouter } from "./certificate.js";
import { dashboardRouter } from "./dashboard.js";
import { siteRouter } from "./site.js";
import { newsRouter } from "./news.js";
import { faqRouter } from "./faq.js";
import { homeRouter } from "./home.js";
import { awardRouter } from "./award.js";
import { blogRouter } from "./blog.js";
import { inquiryRouter } from "./inquiry.js";
import { clientRouter } from "./client.js";
import { tenderRouter } from "./tender.js";

const v1AdminRouter = Router();
// All routes go here
v1AdminRouter.use("/", siteRouter);
v1AdminRouter.use("/auth", authRouter);
v1AdminRouter.use("/setting", settingRouter);
v1AdminRouter.use("/user", userRouter);
v1AdminRouter.use("/menu", menuRouter);
v1AdminRouter.use("/service", serviceRouter);
v1AdminRouter.use("/certificate", certificateRouter);
v1AdminRouter.use("/dashboard", dashboardRouter);
v1AdminRouter.use("/news", newsRouter);
v1AdminRouter.use("/faq", faqRouter);
v1AdminRouter.use("/home", homeRouter);
v1AdminRouter.use("/award", awardRouter);
v1AdminRouter.use("/blog", blogRouter);
v1AdminRouter.use("/inquiry", inquiryRouter);
v1AdminRouter.use("/clientele", clientRouter);
v1AdminRouter.use("/tender", tenderRouter);

export { v1AdminRouter };
