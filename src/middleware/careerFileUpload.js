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
      file.mimetype === "image/png"
    ) {
      directory =
        userRole == "publisher" ? UPLOADS_PATH_TEMP.CAREER_IMAGE : UPLOADS_PATH.CAREER_IMAGE;
    } else if (
      file.mimetype === "application/pdf" ||
      file.mimetype === "application/msword" ||
      file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      directory = userRole == "publisher" ? UPLOADS_PATH_TEMP.CAREER_DOC : UPLOADS_PATH.CAREER_DOC;
    } else {
      directory = userRole == "publisher" ? UPLOADS_PATH_TEMP.CAREER : UPLOADS_PATH.CAREER;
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
    file.mimetype === "application/pdf" ||
    file.mimetype === "application/msword" ||
    file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" //
  ) {
    cb(null, true);
  } else {
    return cb({ code: "LIMIT_FILE_TYPE" });
  }
};
const careerFileUpload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 25 },
  fileFilter: fileFilter,
});

export { careerFileUpload };
