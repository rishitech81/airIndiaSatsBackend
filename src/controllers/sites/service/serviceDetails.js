import model from "../../../models/index.js";
import { StatusError } from "../../../config/index.js";
import { fn, col } from "sequelize";

/**
 *get service page details
 * @param req
 * @param res
 * @param next
 */
export const serviceDetails = async (req, res, next) => {
  try {
    const reqBody = req.params;
    const slugName = reqBody.id ? reqBody.id : "";
    if (!slugName) throw StatusError.badRequest(res.__("Invalid service"));
    const checkRecordId = await model.service.count({
      where: { slug_name: slugName },
    });
    if (checkRecordId == 0) throw StatusError.badRequest(res.__("Invalid service"));
    let getDetails = await model.service.findOne({
      where: {
        status: "active",
        slug_name: slugName,
      },
      attributes: [
        "uuid",
        ["name", "service_name"],
        "slug_name",
        "caption_text",
        "description",
        [fn("REPLACE", col("detail_file_path"), `public/uploads/`, `public/`), "detail_file_path"],
        "why_caption",
        "why_introduction",
        "why_description",
        "why_reason_list",
        [fn("REPLACE", col("why_file_path"), `public/uploads/`, `public/`), "why_file_path"],
      ],
    });
    if (getDetails) {
      getDetails.dataValues.why_reason_list = !getDetails.dataValues.why_reason_list
        ? null
        : JSON.parse(getDetails.dataValues.why_reason_list);
    } else {
      throw StatusError.notFound(res.__("data not found"));
    }
    res.ok(getDetails);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
