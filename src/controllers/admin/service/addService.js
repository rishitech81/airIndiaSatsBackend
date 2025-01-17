import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { StatusError } from "../../../config/index.js";
import { Op } from "sequelize";
/**
 * addService
 * @param req
 * @param res
 */
export const addService = async (req, res, next) => {
  try {
    const { name, description, caption, icon, cta_button_text, cta_button_url, order_no } = req.body;

    let menuDetails = {
      name: name,
      description: description,
      caption: caption,
      // icon:icon,
      cta_button_text: cta_button_text,
      cta_button_url: cta_button_url,
      order_no: order_no,
      created_at: await customDateTimeHelper.getCurrentDateTime(),
      created_by: req.userDetails.userId,
    };

    // check for service email existance in table
    const isExistsService = await model.service.findOne({
      attributes: ["id"],
      where: {
        name: name,
        status: { [Op.ne]: "deleted" },
      },
    });

    if (isExistsService) throw StatusError.badRequest(res.__("menuAlreadyExists"));

    const serviceInformation = await model.service.create(menuDetails);

    if (serviceInformation && serviceInformation.id > 0) {
      res.ok({
        message: res.__("success"),
        data: serviceInformation,
      });
    } else {
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    next(error);
  }
};
