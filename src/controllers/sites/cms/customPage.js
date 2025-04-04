import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 * get custom page details
 * @param req
 * @param res
 * @param next
 */
export const customPage = async (req, res, next) => {
  try {
    const pages = req.params.page;
    let getpage = await model.cmsPage.findOne({
      where: {
        slug: pages,
        status: "active",
        type: "custom",
      },
      attributes: [
        "id",
        "title",
        "body",
        ["display_text", "banner_text"],
        [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "banner"],
      ],
    });
    if (getpage) {
      res.ok({
        title: getpage.title ? getpage.title : "",
        content: getpage.body ? getpage.body : "",
        banner: getpage.banner ? getpage.banner : "",
      });
    } else {
      throw StatusError.notFound(res.__("Page not found"));
    }
  } catch (error) {
    next(error);
  }
};
