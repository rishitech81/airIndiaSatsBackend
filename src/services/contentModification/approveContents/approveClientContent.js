import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveClientContent = async (action, tempClient, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.client.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = tempClient.client_name;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.client.findOne({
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

    const inputDetails = {
      uuid: tempClient.uuid ?? uuidv4(),
      client_name: tempClient.client_name ?? null,
      company_name: tempClient.company_name ?? null,
      designation: tempClient.designation ?? null,
      description: tempClient.description ?? null,
      client_feedback: tempClient.client_feedback ?? null,
      file_path: !tempClient.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempClient.file_path),
      list_order: listOrder,
      slug_name: slugName,
      status: tempClient.status,
      created_at: tempClient.created_at,
      created_by: tempClient.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.client.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempClient.update(
        {
          client_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempClient.id },
        },
      );
      retStr = true;
      const checkTemp = !tempClient.file_path ? false : tempClient.file_path.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(tempClient.file_path, inputDetails.file_path);
    }
  } else if (action == "edit") {
    let requestDetails = {
      client_name: tempClient.client_name ?? null,
      company_name: tempClient.company_name ?? null,
      designation: tempClient.designation ?? null,
      description: tempClient.description ?? null,
      client_feedback: tempClient.client_feedback ?? null,
      file_path: !tempClient.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempClient.file_path),
      slug_name: !tempClient.slug_name ? null : tempClient.slug_name,
      status: tempClient.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.client.update(requestDetails, {
      where: { id: tempClient.client_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !tempClient.file_path ? false : tempClient.file_path.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempClient.file_path, requestDetails.file_path);
    }
  } else if (action == "delete") {
    const desRes = await model.client.destroy({
      where: { id: tempClient.client_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
