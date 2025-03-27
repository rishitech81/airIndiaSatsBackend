import { StatusError } from "../../../config/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import model from "../../../models/index.js";
import { notificationService } from "../../../services/index.js";

/**
 * User can contactUs with details
 * @param req
 * @param res
 * @param next
 */
export const contact = async (req, res, next) => {
  try {
    const reqBody = req.body;
    // checking for country existance
    const checkCountry = await model.country.findOne({
      where: { id: reqBody.country_id, status: "active" },
    });
    if (!checkCountry) throw StatusError.badRequest(res.__("country is not valid"));
    // checking for contactPurpose existance
    const checkContactPurpose = await model.contactPurpose.findOne({
      where: { id: reqBody.purpose_type_id, status: "active" },
    });
    if (!checkContactPurpose) throw StatusError.badRequest(res.__("purpose is not valid"));
    // prepare data for insertion
    let data = {
      name: reqBody.name,
      email: reqBody.email,
      company_name: reqBody.company_name ?? null,
      country_id: reqBody.country_id,
      purpose_type_id: reqBody.purpose_type_id,
      message: reqBody.message,
      site_language: "en",
      created_at: await customDateTimeHelper.getCurrentDateTime(),
    };
    // contact details insertion
    const result = await model.contactUs.create(data);
    if (result.id) {
      const param = {
        title: "A new inquiry received",
        item_id: result.id,
        item_description: `${data.name} has made an inquiry`,
        item: data,
        created_by: null,
        notification_type: "inquiry",
      };
      await notificationService.generateNotification(param);
      res.ok({
        message: res.__("Data successfully submitted"),
      });
    } else {
      throw StatusError.badRequest(res.__("serverError"));
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};
