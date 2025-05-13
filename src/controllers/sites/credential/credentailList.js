import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { fn, col } from "sequelize";

/**
 *get credentail list page details
 * @param req
 * @param res
 * @param next
 */
export const credentailList = async (req, res, next) => {
  try {
    let credentials = await model.credential.findAll({
      where: {
        status: "active",
      },
      attributes: [
        "uuid",
        [col("credentialCategory.name"), "category_name"],
        "title",
        [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
      ],
      include: [
        {
          model: model.credentialCategory,
          where: {
            status: "active",
          },
          attributes: [],
          required: true,
        },
      ],
    });
    let certificates = await model.certificate.findAll({
      where: {
        status: "active",
      },
      attributes: [["name", "certificate_name"]],
    });
    if ((credentials && credentials.length > 0) || (certificates && certificates.length > 0)) {
      if (credentials && credentials.length > 0) {
        const credential = credentials.reduce((acc, item) => {
          const category = item?.dataValues?.category_name;
          if (!acc[category]) {
            acc[category] = [];
          }
          acc[category].push(item);
          return acc;
        }, {});
        credentials = credential;
        if (credentials) {
          credentials = Object.entries(credential).map(([name, items]) => ({
            name,
            items,
          }));
        }
      }

      res.ok({ credentials: credentials ?? [], certificates: certificates ?? [] });
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
