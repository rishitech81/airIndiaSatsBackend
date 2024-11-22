import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";

/**
 * editService
 * @param req
 * @param res
 */
export const editService = async (req, res, next) => {
  try {
    const loginUserId = req.userDetails.userId;
    const { id, name, description, caption, icon, cta_button_text, cta_button_url, order_no } =
      req.body;

    if (!id) throw StatusError.badRequest(res.__("Invalid id"));

    // check for service id existance in table
    const isExistsService = await model.service.findOne({
      attributes: ["id", "name", "created_by"],
      where: {
        id: id,
        status: { [Op.ne]: "deleted" },
      },
    });

    if (!isExistsService) throw StatusError.badRequest(res.__("Invalid id"));

    let serviceDetails = {
      name: name,
      description: description,
      caption: caption,
      // icon:icon,
      cta_button_text: cta_button_text,
      cta_button_url: cta_button_url,
      order_no: order_no,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const [serviceInformation] = await model.service.update(serviceDetails, {
      where: { id: id },
    });

    if (serviceInformation > 0) {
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
