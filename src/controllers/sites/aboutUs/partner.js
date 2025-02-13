import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get partner for about page details
 * @param req
 * @param res
 * @param next
 */
export const partner = async (req, res, next) => {
  try {
    let partners = await model.partner.findAll({
      where: {
        status: "active",
      },
      attributes: [
        "id",
        "uuid",
        "partner_name",
        "slug_name",
        [
          fn("REPLACE", col("file_path"), `public/uploads/`, `${envs.apiBaseUrl}api/v1/public/`),
          "file_path",
        ],
      ],
    });
    if (partners && partners.length > 0) {
      res.ok({ results: partners });
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
