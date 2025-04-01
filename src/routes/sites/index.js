import { Router } from "express";
import path from "path";
import fs from "fs";
import { authRouter } from "./auth.js";
import { siteRouter } from "./site.js";
import { userRouter } from "./user.js";
import { homeRouter } from "./homepage.js";
import { blogRouter } from "./blog.js";
import { aboutRouter } from "./aboutpage.js";
import { faqRouter } from "./faqpage.js";
import { contactRouter } from "./contactpage.js";
import { serviceRouter } from "./service.js";
import { mediaRouter } from "./media.js";
import { clientRouter } from "./client.js";
import { otherRouter } from "./other.js";

const v1SiteRouter = Router();

// All auth routes will go here
v1SiteRouter.use("/", [siteRouter, serviceRouter, mediaRouter, clientRouter, otherRouter]);
v1SiteRouter.use("/auth", authRouter);
v1SiteRouter.use("/user", userRouter);
v1SiteRouter.use("/home", homeRouter);
v1SiteRouter.use("/blog", blogRouter);
v1SiteRouter.use("/about", aboutRouter);
v1SiteRouter.use("/faq", faqRouter);
v1SiteRouter.use("/contact", contactRouter);

//start used for testing purpose
v1SiteRouter.get("/image/logo", (req, res) => {
  res.sendFile(path.resolve("src/assets/images/logo", "logo.png"));
});

v1SiteRouter.get("/public/:module/:type/:file", (req, res) => {
  const fileName = req.params.file ? req.params.file : "";
  const moduleName = req.params.module ? req.params.module : "";
  const typeName = req.params.type ? req.params.type : "";
  if (fileName && moduleName && typeName) {
    if (fs.existsSync(path.resolve(`public/uploads/${moduleName}/${typeName}`, `${fileName}`))) {
      res.sendFile(path.resolve(`public/uploads/${moduleName}/${typeName}`, `${fileName}`));
    } else if (fs.existsSync(path.resolve(`src/assets/${moduleName}/${typeName}`, `${fileName}`)))
      res.sendFile(path.resolve(`src/assets/${moduleName}/${typeName}`, `${fileName}`));
    else res.sendFile(path.resolve("src/assets/images", "noi.jpg"));
  } else res.sendFile(path.resolve("src/assets/images", "noi.jpg"));
});

v1SiteRouter.get("/public/temp/:module/:type/:file", (req, res) => {
  const fileName = req.params.file ? req.params.file : "";
  const moduleName = req.params.module ? req.params.module : "";
  const typeName = req.params.type ? req.params.type : "";
  if (fileName && moduleName && typeName) {
    if (fs.existsSync(path.resolve(`public/uploads/temp/${moduleName}/${typeName}`, `${fileName}`)))
      res.sendFile(path.resolve(`public/uploads/temp/${moduleName}/${typeName}`, `${fileName}`));
    else if (fs.existsSync(path.resolve(`src/assets/${moduleName}/${typeName}`, `${fileName}`)))
      res.sendFile(path.resolve(`src/assets/${moduleName}/${typeName}`, `${fileName}`));
    else res.sendFile(path.resolve("src/assets/images", "noi.jpg"));
  } else res.sendFile(path.resolve("src/assets/images", "noi.jpg"));
});

//end used for testing purpose
export { v1SiteRouter };
