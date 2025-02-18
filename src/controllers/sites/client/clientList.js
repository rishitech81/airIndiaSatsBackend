import model from "../../../models/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op, fn, col } from "sequelize";

/**
 *get client list page details
 * @param req
 * @param res
 * @param next
 */
export const clientList = async (req, res, next) => {
  try {
    let clients = await model.client.findAll({
      where: {
        status: "active",
      },
      attributes: [
        "uuid",
        "client_name",
        "company_name",
        "slug_name",
        [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
      ],
      order: [["id", "asc"]],
    });

    if (clients && clients.length > 0) {
      res.ok({ results: clients });
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
