import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveFaqCategoryContent = async (action, tempFaqCategory, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalFaqs = await model.faqCategory.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = tempFaqCategory.name;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.faqCategory.findOne({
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
    let listOrder = (totalFaqs ?? 0) + 1;
    let inputDetails = {
      uuid: tempFaqCategory.uuid ?? uuidv4(),
      name: tempFaqCategory.name,
      slug_name: slugName,
      list_order: listOrder,
      status: !tempFaqCategory.status ? null : tempFaqCategory.status,
      created_at: tempFaqCategory.created_at,
      created_by: tempFaqCategory.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.faqCategory.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempFaqCategory.update(
        {
          faq_category_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempFaqCategory.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      name: !tempFaqCategory.name ? null : tempFaqCategory.name,
      slug_name: !tempFaqCategory.slug_name ? null : tempFaqCategory.slug_name,
      status: !tempFaqCategory.status ? null : tempFaqCategory.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.faqCategory.update(requestDetails, {
      where: { id: tempFaqCategory.faq_category_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    const desRes = await model.faqCategory.destroy({
      where: { id: tempFaqCategory.faq_category_id },
    });
    if (desRes > 0) {
      await model.faq.destroy({
        where: { faq_category_id: tempFaqCategory.faq_category_id },
      });
      retStr = true;
    }
  }
  return retStr;
};
