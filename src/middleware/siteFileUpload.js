import multer from "multer";
import fs from "fs";
import { UPLOADS_PATH, UPLOADS_PATH_TEMP } from "../utils/constants.js";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let directory = UPLOADS_PATH;
    const userRole = req?.userDetails?.user_type ?? "";
    if (
      file.mimetype === "image/jpg" ||
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/png" ||
      file.mimetype === "image/gif"
    ) {
      directory = userRole == "publisher" ? UPLOADS_PATH_TEMP.SITE_IMAGE : UPLOADS_PATH.SITE_IMAGE;
    } else if (file.mimetype === "video/mp4") {
      directory = userRole == "publisher" ? UPLOADS_PATH_TEMP.SITE_VIDEO : UPLOADS_PATH.SITE_VIDEO;
    } else {
      directory = userRole == "publisher" ? UPLOADS_PATH_TEMP.SITE : UPLOADS_PATH.SITE;
    }
    if (!fs.existsSync(directory)) {
      fs.mkdirSync(directory, { recursive: true });
    }

    cb(null, directory);
  },
  filename: function (req, file, cb) {
    const uniqueSuffixName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    return cb(null, uniqueSuffixName + "-" + file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/png" ||
    file.mimetype === "image/gif" ||
    file.mimetype === "video/mp4"
  ) {
    cb(null, true);
  } else {
    return cb({ code: "LIMIT_FILE_TYPE" });
  }
};
const siteFileUpload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 25 },
  fileFilter: fileFilter,
});

export { siteFileUpload };
