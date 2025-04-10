import multer from "multer";
import fs from "fs";
import { UPLOADS_PATH, UPLOADS_PATH_TEMP } from "../utils/constants.js";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let directory = UPLOADS_PATH;
    const userRole = req?.userDetails?.user_type ?? "";
    if (
      file.mimetype === "application/zip" || // Allow ZIP files
      file.mimetype === "application/x-zip-compressed" || // Sometimes used for ZIP files
      file.mimetype === "application/x-zip" ||
      file.mimetype === "application/pdf" || // For PDF files
      file.mimetype === "application/msword" || // For DOC files
      file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" //
    ) {
      directory =
        userRole == "publisher"
          ? UPLOADS_PATH_TEMP.TENDER_ATTACHMENT
          : UPLOADS_PATH.TENDER_ATTACHMENT;
    } else {
      directory = userRole == "publisher" ? UPLOADS_PATH_TEMP.TENDER : UPLOADS_PATH.TENDER;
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
    file.mimetype === "application/zip" || // Allow ZIP files
    file.mimetype === "application/x-zip-compressed" || // Sometimes used for ZIP files
    file.mimetype === "application/x-zip" ||
    file.mimetype === "application/pdf" || // For PDF files
    file.mimetype === "application/msword" || // For DOC files
    file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" //
  ) {
    cb(null, true);
  } else {
    return cb({ code: "LIMIT_FILE_TYPE" });
  }
};
const tenderFileUpload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 25 },
  fileFilter: fileFilter,
});

export { tenderFileUpload };
