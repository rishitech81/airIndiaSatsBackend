import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { fn, col } from "sequelize";

/**
 * get custom page details
 * @param req
 * @param res
 * @param next
 */
export const customPage = async (req, res, next) => {
  try {
    const page = req.params.page;
    let pageRes = {};
    const getpage = await model.cmsCustomPage.findOne({
      where: {
        slug_name: page,
        status: "active",
      },
      attributes: [
        "page_title",
        "page_menu",
        "meta",
        "display_text",
        //["display_text", "banner_text"],
        [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
        "blone_caption_text",
        "blone_title",
        "blone_short_quotes",
        "blone_description",
        "blone_feature_list",
        [fn("REPLACE", col("blone_file_rec"), `public/uploads/`, `public/`), "blone_file_rec"],
        [
          fn("REPLACE", col("blone_file_sqa_up"), `public/uploads/`, `public/`),
          "blone_file_sqa_up",
        ],
        [
          fn("REPLACE", col("blone_file_sqa_dn"), `public/uploads/`, `public/`),
          "blone_file_sqa_dn",
        ],
        [fn("REPLACE", col("bltwo_strip_file"), `public/uploads/`, `public/`), "bltwo_strip_file"],
        "blthree_caption_text",
        "blthree_title",
        "blthree_description",
        "blthree_feature_list",
        "blfour_caption_text",
        "blfour_title",
        "blfour_description",
        "blfour_feature_list",
        [fn("REPLACE", col("blfour_file"), `public/uploads/`, `public/`), "blfour_file"],
        "blfive_title",
        "blfive_description",
        "blfive_feature_list",
      ],
    });
    if (getpage) {
      pageRes.page_menu = !getpage.dataValues.page_menu ? "" : getpage.dataValues.page_menu;
      pageRes.page_title = !getpage.dataValues.page_title ? "" : getpage.dataValues.page_title;
      pageRes.page_meta = !getpage.dataValues.meta ? "" : getpage.dataValues.meta;
      if (
        (getpage.dataValues.display_text && getpage.dataValues.display_text != "") ||
        (getpage.dataValues.file_path && getpage.dataValues.file_path != "")
      ) {
        pageRes.banner = {};
        pageRes.banner.banner_text = !getpage.dataValues.display_text
          ? ""
          : getpage.dataValues.display_text;
        pageRes.banner.file_path = !getpage.dataValues.file_path
          ? ""
          : getpage.dataValues.file_path;
      } else {
        pageRes.banner = null;
      }

      if (
        (getpage.dataValues.blone_caption_text && getpage.dataValues.blone_caption_text != "") ||
        (getpage.dataValues.blone_title && getpage.dataValues.blone_title != "") ||
        (getpage.dataValues.blone_short_quotes && getpage.dataValues.blone_short_quotes != "") ||
        (getpage.dataValues.blone_description && getpage.dataValues.blone_description != "") ||
        (getpage.dataValues.blone_feature_list && getpage.dataValues.blone_feature_list != "[]") ||
        (getpage.dataValues.blone_file_rec && getpage.dataValues.blone_file_rec != "") ||
        (getpage.dataValues.blone_file_sqa_up && getpage.dataValues.blone_file_sqa_up != "") ||
        (getpage.dataValues.blone_file_sqa_dn && getpage.dataValues.blone_file_sqa_dn != "")
      ) {
        pageRes.block_a = {};
        pageRes.block_a.caption_text = !getpage.dataValues.blone_caption_text
          ? ""
          : getpage.dataValues.blone_caption_text;
        pageRes.block_a.title = !getpage.dataValues.blone_title
          ? ""
          : getpage.dataValues.blone_title;
        pageRes.block_a.description = !getpage.dataValues.blone_description
          ? ""
          : getpage.dataValues.blone_description;
        pageRes.block_a.feature_list = !getpage.dataValues.blone_feature_list
          ? []
          : JSON.parse(getpage.dataValues.blone_feature_list);
        pageRes.block_a.file_rec = !getpage.dataValues.blone_file_rec
          ? ""
          : getpage.dataValues.blone_file_rec;
        pageRes.block_a.file_sqa_up = !getpage.dataValues.blone_file_sqa_up
          ? ""
          : getpage.dataValues.blone_file_sqa_up;
        pageRes.block_a.file_sqa_dn = !getpage.dataValues.blone_file_sqa_dn
          ? ""
          : getpage.dataValues.blone_file_sqa_dn;
        pageRes.block_a.short_quotes = !getpage.dataValues.blone_short_quotes
          ? ""
          : getpage.dataValues.blone_short_quotes;
      } else {
        pageRes.block_a = null;
      }
      if (getpage.dataValues.bltwo_strip_file && getpage.dataValues.bltwo_strip_file != "") {
        pageRes.block_b = {};
        pageRes.block_b.strip_file = !getpage.dataValues.bltwo_strip_file
          ? ""
          : getpage.dataValues.bltwo_strip_file;
      } else {
        pageRes.block_b = null;
      }
      if (
        (getpage.dataValues.blthree_caption_text &&
          getpage.dataValues.blthree_caption_text != "") ||
        (getpage.dataValues.blthree_title && getpage.dataValues.blthree_title != "") ||
        (getpage.dataValues.blthree_description && getpage.dataValues.blthree_description != "") ||
        (getpage.dataValues.blthree_feature_list && getpage.dataValues.blthree_feature_list != "[]")
      ) {
        pageRes.block_c = {};
        pageRes.block_c.caption_text = !getpage.dataValues.blthree_caption_text
          ? ""
          : getpage.dataValues.blthree_caption_text;
        pageRes.block_c.title = !getpage.dataValues.blthree_title
          ? ""
          : getpage.dataValues.blthree_title;
        pageRes.block_c.description = !getpage.dataValues.blthree_description
          ? ""
          : getpage.dataValues.blthree_description;
        pageRes.block_c.feature_list = !getpage.dataValues.blthree_feature_list
          ? ""
          : JSON.parse(getpage.dataValues.blthree_feature_list);
      } else {
        pageRes.block_c = null;
      }

      if (
        (getpage.dataValues.blfour_caption_text && getpage.dataValues.blfour_caption_text != "") ||
        (getpage.dataValues.blfour_title && getpage.dataValues.blfour_title != "") ||
        (getpage.dataValues.blfour_description && getpage.dataValues.blfour_description != "") ||
        (getpage.dataValues.blfour_feature_list &&
          getpage.dataValues.blfour_feature_list != "[]") ||
        (getpage.dataValues.blfour_file && getpage.dataValues.blfour_file != "")
      ) {
        pageRes.block_d = {};
        pageRes.block_d.caption_text = !getpage.dataValues.blfour_caption_text
          ? ""
          : getpage.dataValues.blfour_caption_text;
        pageRes.block_d.title = !getpage.dataValues.blfour_title
          ? ""
          : getpage.dataValues.blfour_title;
        pageRes.block_d.description = !getpage.dataValues.blfour_description
          ? ""
          : getpage.dataValues.blfour_description;
        pageRes.block_d.feature_list = !getpage.dataValues.blfour_feature_list
          ? ""
          : JSON.parse(getpage.dataValues.blfour_feature_list);
        pageRes.block_d.file_path = !getpage.dataValues.blfour_file
          ? ""
          : getpage.dataValues.blfour_file;
      } else {
        pageRes.block_d = null;
      }
      if (
        (getpage.dataValues.blfive_title && getpage.dataValues.blfive_title != "") ||
        (getpage.dataValues.blfive_description && getpage.dataValues.blfive_description != "") ||
        (getpage.dataValues.blfive_feature_list && getpage.dataValues.blfive_feature_list != "[]")
      ) {
        pageRes.block_e = {};
        pageRes.block_e.title = !getpage.dataValues.blfive_title
          ? ""
          : getpage.dataValues.blfive_title;
        pageRes.block_e.description = !getpage.dataValues.blfive_description
          ? ""
          : getpage.dataValues.blfive_description;
        pageRes.block_e.feature_list = !getpage.dataValues.blfive_feature_list
          ? ""
          : JSON.parse(getpage.dataValues.blfive_feature_list);
      } else {
        pageRes.block_e = null;
      }
      res.ok(pageRes);
    } else {
      throw StatusError.notFound(res.__("Page not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
