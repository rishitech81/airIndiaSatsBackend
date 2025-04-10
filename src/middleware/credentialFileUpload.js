import multer from "multer";
import fs from "fs";
import { UPLOADS_PATH, UPLOADS_PATH_TEMP } from "../utils/constants.js";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let directory = UPLOADS_PATH;
    const userRole = req?.userDetails?.user_type ?? "";
    if (file.mimetype === "application/pdf") {
      directory =
        userRole == "publisher"
          ? UPLOADS_PATH_TEMP.CREDENTIALS_ATTACHMENT
          : UPLOADS_PATH.CREDENTIALS_ATTACHMENT;
    } else {
      directory =
        userRole == "publisher" ? UPLOADS_PATH_TEMP.CREDENTIALS : UPLOADS_PATH.CREDENTIALS;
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
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    return cb({ code: "LIMIT_FILE_TYPE" });
  }
};
const credentialFileUpload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 25 },
  fileFilter: fileFilter,
});

export { credentialFileUpload };
