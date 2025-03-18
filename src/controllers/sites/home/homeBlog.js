import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get blog for home page details
 * @param req
 * @param res
 * @param next
 */
export const homeBlog = async (req, res, next) => {
  try {
    const getSetBlog = await model.siteSetting.findOne({
      where: {
        key_name: "home.blog",
        status: "active",
      },
      attributes: ["setting_value"],
    });
    let getBlog = [];
    if (getSetBlog && JSON.parse(getSetBlog.setting_value).length > 0) {
      getBlog = await model.blog.findAll({
        where: {
          status: "active",
          id: { [Op.in]: JSON.parse(getSetBlog.setting_value) },
        },
        attributes: ["uuid", "blog_title", "slug_name", "blog_short_description"],
        include: [
          {
            attributes: [
              [
                fn("REPLACE", col("blogImages.file_path"), `public/uploads/`, `public/`),
                "file_path",
              ],
            ],
            model: model.blogImage,
            where: { status: "active" },
            required: false,
          },
        ],
        order: [["id", "desc"]],
        limit: 3,
      });
    }
    // if (getBlog && getBlog.length > 0) {
    //   getBlog = getBlog.map((record, i) => {
    //     i = i > 3 ? 0 : i;
    //     record.dataValues.bg_img = `public/images/bg-img/s${i + 1}-serbg.jpg`;
    //     record.dataValues.blog_images =
    //       record.dataValues.blogImages.length > 0 ? record.dataValues.blogImages : [];
    //     delete record.dataValues.blogImages;
    //     return record;
    //   });

    //   res.ok({ results: getBlog });
    // } else {
    //   throw StatusError.notFound(res.__("data not found"));
    // }
    if (getBlog && getBlog.length > 0) {
      getBlog = getBlog.map((record, i) => {
        i = i > 3 ? 0 : i;
        record.dataValues.bg_img = `public/images/bg-img/s${i + 1}-serbg.jpg`;
        record.dataValues.blog_images =
          record.dataValues.blogImages.length > 0 ? record.dataValues.blogImages : [];
        delete record.dataValues.blogImages;
        return record;
      });
    }
    res.ok({ results: getBlog });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
