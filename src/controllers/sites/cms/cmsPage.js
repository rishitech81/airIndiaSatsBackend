import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";

/**
 * get cms page details
 * @param req
 * @param res
 * @param next
 */
export const cms = async (req, res, next) => {
  try {
    const pages = req.params.page;
    let getpage = await model.cmsPage.findOne({
      where: {
        slug: pages,
        status: "active"
      },
      attributes: ["id", "title", "body"],
    });
    if (getpage) {
      res.ok({
        title: getpage.title ? getpage.title : "",
        content: getpage.body ? getpage.body : "",
      });
    } else {
      throw StatusError.notFound(res.__("Page not found"));
    }
  } catch (error) {
    next(error);
  }
};
