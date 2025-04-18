import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveCredentialCategoryContent = async (
  action,
  tempCredentialCategory,
  loginUserId,
) => {
  let retStr = false;
  if (action == "add") {
    const totalCredential = await model.credentialCategory.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = tempCredentialCategory.name;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in credential category table
      const isExists = await model.credentialCategory.findOne({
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
    let listOrder = (totalCredential ?? 0) + 1;
    let inputDetails = {
      uuid: tempCredentialCategory.uuid ?? uuidv4(),
      name: !tempCredentialCategory.name ? null : tempCredentialCategory.name,
      slug_name: slugName,
      list_order: listOrder,
      status: !tempCredentialCategory.status ? null : tempCredentialCategory.status,
      created_at: tempCredentialCategory.created_at,
      created_by: tempCredentialCategory.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.credentialCategory.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempCredentialCategory.update(
        {
          credential_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempCredentialCategory.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      name: !tempCredentialCategory.name ? null : tempCredentialCategory.name,
      slug_name: !tempCredentialCategory.slug_name ? null : tempCredentialCategory.slug_name,
      status: !tempCredentialCategory.status ? null : tempCredentialCategory.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.credentialCategory.update(requestDetails, {
      where: { id: tempCredentialCategory.credential_category_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    const desRes = await model.credentialCategory.destroy({
      where: { id: tempCredentialCategory.credential_category_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
