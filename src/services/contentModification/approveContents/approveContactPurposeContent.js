import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveContactPurposeContent = async (action, tempContactPurpose, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.contactPurpose.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = tempContactPurpose.name;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.contactPurpose.findOne({
        where: { slug_name: generatedSlug },
        attributes: ["id", "slug_name"],
      });
      if (!isExists) {
        regenarate = false;
        slugName = generatedSlug;
        break;
      } else {
        regenarate = true;
        rslug = generatedSlug;
      }
    }

    let listOrder = (totalRecord ?? 0) + 1;
    let inputDetails = {
      uuid: tempContactPurpose.uuid ?? uuidv4(),
      name: !tempContactPurpose.name ? null : tempContactPurpose.name,
      list_order: listOrder,
      slug_name: slugName,
      status: !tempContactPurpose.status ? null : tempContactPurpose.status,
      created_at: tempContactPurpose.created_at,
      created_by: tempContactPurpose.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.contactPurpose.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempContactPurpose.update(
        {
          team_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempContactPurpose.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      name: !tempContactPurpose.name ? null : tempContactPurpose.name,
      slug_name: !tempContactPurpose.slug_name ? null : tempContactPurpose.slug_name,
      status: !tempContactPurpose.status ? null : tempContactPurpose.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.contactPurpose.update(requestDetails, {
      where: { id: tempContactPurpose.contact_purpose_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    const desRes = await model.contactPurpose.destroy({
      where: { id: tempContactPurpose.contact_purpose_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
