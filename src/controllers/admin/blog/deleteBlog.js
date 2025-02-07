import model from "../../../models/index.js";
import { Op } from "sequelize";
import { StatusError } from "../../../config/index.js";

/**
 * deleteBlog
 * @param req
 * @param res
 */
export const deleteBlog = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const blogId = reqBody.id ? reqBody.id : "";
    if (!blogId) throw StatusError.badRequest(res.__("Invalid id"));

    const checkId = await model.blog.count({
      where: { id: blogId },
    });
    if (checkId == 0) throw StatusError.badRequest(res.__("Invalid id"));
    const loginUserId = req.userDetails.userId;

    const desResp = await model.blog.destroy({
      where: { id: blogId },
    });
    
    if (desResp > 0) {
      await model.blogImage.destroy({
        where: { blog_id: blogId },
      });
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    next(error);
  }
};
