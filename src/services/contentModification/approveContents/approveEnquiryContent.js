import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";

export const approveEnquiryContent = async (action, tempContactUs, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    let inputDetails = {
      name: !tempContactUs.name ? null : tempContactUs.name,
      email: !tempContactUs.email ? null : tempContactUs.email,
      company_name: !tempContactUs.company_name ? null : tempContactUs.company_name,
      country_id: !tempContactUs.country_id ? null : tempContactUs.country_id,
      purpose_type_id: !tempContactUs.purpose_type_id ? null : tempContactUs.purpose_type_id,
      remarks: !tempContactUs.remarks ? null : tempContactUs.remarks,
      message: !tempContactUs.message ? null : tempContactUs.message,
      site_language: !tempContactUs.site_language ? null : tempContactUs.site_language,
      has_read: !tempContactUs.has_read ? null : tempContactUs.has_read,
      created_at: tempContactUs.created_at,
      created_by: tempContactUs.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.contactUs.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempContactUs.update(
        {
          contact_us_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempContactUs.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      name: !tempContactUs.name ? null : tempContactUs.name,
      email: !tempContactUs.email ? null : tempContactUs.email,
      company_name: !tempContactUs.company_name ? null : tempContactUs.company_name,
      country_id: !tempContactUs.country_id ? null : tempContactUs.country_id,
      purpose_type_id: !tempContactUs.purpose_type_id ? null : tempContactUs.purpose_type_id,
      remarks: !tempContactUs.remarks ? null : tempContactUs.remarks,
      message: !tempContactUs.message ? null : tempContactUs.message,
      site_language: !tempContactUs.site_language ? null : tempContactUs.site_language,
      has_read: !tempContactUs.has_read ? null : tempContactUs.has_read,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.contactUs.update(requestDetails, {
      where: { id: tempContactUs.contact_us_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    const desRes = await model.contactUs.destroy({
      where: { id: tempContactUs.contact_us_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
