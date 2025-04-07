import { StatusError } from "../../config/index.js";
function customFileUpload(multerUploadFunction) {
  return (req, res, next) =>
    multerUploadFunction(req, res, (err) => {
      // handle Multer error
      //console.log(err);
      if (err && err.name && err.name === "MulterError") {
        //throw StatusError.badRequest("MulterError");
        return next(StatusError.badRequest("MulterError"));
      } else if (err && err.code && err.code === "LIMIT_FILE_TYPE") {
        //throw StatusError.badRequest("Invalid file type");
        return next(StatusError.badRequest("Invalid file type"));
      } else if (err) {
        //throw StatusError.badRequest("fileUploadError");
        return next(StatusError.badRequest("fileUploadError"));
      } else {
        next();
      }
    });
}
export { customFileUpload };
