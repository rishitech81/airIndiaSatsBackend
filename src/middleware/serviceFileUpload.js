import multer from "multer";
import fs from "fs";
import { UPLOADS_PATH } from "../utils/constants.js";
 
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let directory = UPLOADS_PATH;
    if (
      file.mimetype === "image/jpg" ||
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/png"
    ) {
      directory = UPLOADS_PATH.SERVICE_IAMGE;
    } else {
      directory = UPLOADS_PATH.SERVICE;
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
    file.mimetype === "image/png"
  ) {
    cb(null, true);
  } else {
    return cb({ code: "LIMIT_FILE_TYPE" });
  }
};
const serviceFileUpload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 25 },
  fileFilter: fileFilter,
});
 
export { serviceFileUpload };
 
 