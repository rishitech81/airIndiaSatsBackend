import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get gallery list page details
 * @param req
 * @param res
 * @param next
 */
export const galleryList = async (req, res, next) => {
  try {
    let gallery = await model.gallery.findAll({
      where: {
        status: "active",
      },
      attributes: [
        "uuid",
        "title",
        [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
      ],
      order: [["id", "desc"]],
    });

    if (gallery && gallery.length > 0) {
      res.ok({ results: gallery });
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
