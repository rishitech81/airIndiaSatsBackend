import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get gallery details page details
 * @param req
 * @param res
 * @param next
 */
export const galleryDetails = async (req, res, next) => {
  try {
    const reqBody = req.params;
    const uuid = reqBody.id ? reqBody.id : "";
    if (!uuid) throw StatusError.badRequest(res.__("Invalid id"));
    const checkRecordId = await model.gallery.count({
      where: { uuid: uuid, status: "active" },
    });
    if (checkRecordId == 0) throw StatusError.badRequest(res.__("Invalid id"));
    let gallery = await model.gallery.findOne({
      where: {
        status: "active",
        uuid: uuid,
      },
      attributes: [
        "uuid",
        "title",
        [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
      ],
      order: [["id", "desc"]],
    });
    res.ok(gallery ? gallery : {});
  } catch (error) {
    console.log(error);
    next(error);
  }
};
