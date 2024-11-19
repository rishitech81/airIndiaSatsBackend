import { Router } from "express";
import path from "path";
import fs from "fs";
import { authRouter } from "./auth.js";
import { siteRouter } from "./site.js";
import { userRouter } from "./user.js";
import { homeRouter } from "./homepage.js";

const v1SiteRouter = Router();

// All auth routes will go here
v1SiteRouter.use("/", siteRouter);
v1SiteRouter.use("/auth", authRouter);
v1SiteRouter.use("/user", userRouter);
v1SiteRouter.use("/home", homeRouter);

//start used for testing purpose
v1SiteRouter.get("/image/logo", (req, res) => {
  res.sendFile(path.resolve("src/assets/images/logo", "logo.png"));
});

v1SiteRouter.get("/public/images/:image", (req, res) => {
  const imageName = req.params.image ? req.params.image : "";
  if (imageName) {
    if (fs.existsSync(path.resolve("src/assets/images", `${imageName}`)))
      res.sendFile(path.resolve("src/assets/images", `${imageName}`));
    else res.sendFile(path.resolve("src/assets/images", "noi.jpg"));
  } else res.sendFile(path.resolve("src/assets/images", "noi.jpg"));
});

//end used for testing purpose
export { v1SiteRouter };
