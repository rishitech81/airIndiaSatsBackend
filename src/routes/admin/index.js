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
import { galleryRouter } from "./gallery.js";
import { aboutRouter } from "./about.js";
import { teamRouter } from "./team.js";
import { contactPurposeRouter } from "./contactPurpose.js";
import { careerRouter } from "./career.js";
import { pageContentRouter } from "./pageContent.js";
import { rolePermissionRouter } from "./rolePermission.js";
import { credentialRouter } from "./credential.js";
import { notificationRouter } from "./notification.js";
import { contentApprovalRouter } from "./contentApproval.js";

const v1AdminRouter = Router();
// All routes go here
v1AdminRouter.use("/", [
  siteRouter,
  aboutRouter,
  pageContentRouter,
  rolePermissionRouter,
  notificationRouter,
  contentApprovalRouter,
]);
v1AdminRouter.use("/auth", authRouter);
v1AdminRouter.use("/setting", settingRouter);
v1AdminRouter.use("/user", userRouter);
v1AdminRouter.use("/menu", menuRouter);
v1AdminRouter.use("/service", serviceRouter);
//v1AdminRouter.use("/certificate", certificateRouter);
v1AdminRouter.use("/dashboard", dashboardRouter);
v1AdminRouter.use("/news", newsRouter);
v1AdminRouter.use("/faq", faqRouter);
v1AdminRouter.use("/home", homeRouter);
v1AdminRouter.use("/award", awardRouter);
v1AdminRouter.use("/blog", blogRouter);
v1AdminRouter.use("/inquiry", inquiryRouter);
v1AdminRouter.use("/clientele", clientRouter);
v1AdminRouter.use("/tender", tenderRouter);
v1AdminRouter.use("/media", galleryRouter);
v1AdminRouter.use("/team", teamRouter);
v1AdminRouter.use("/contact-purpose", contactPurposeRouter);
v1AdminRouter.use("/career", careerRouter);
v1AdminRouter.use("/credential", [credentialRouter, certificateRouter]);

export { v1AdminRouter };
