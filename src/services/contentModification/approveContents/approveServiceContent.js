import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper, generalHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveServiceContent = async (action, tempService, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.service.max("list_order");
    let listOrder = (totalRecord ?? 0) + 1;
    const whl = true;
    let slugName = "";
    let rslug = tempService.name;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.service.findOne({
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

    const inputDetails = {
      uuid: tempService.uuid ?? uuidv4(),
      name: tempService.name ?? null,
      slug_name: slugName,
      description: tempService.description ?? null,
      caption_text: tempService.caption_text ?? null,
      file_path: !tempService.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempService.file_path),
      list_order: listOrder,
      detail_file_path: !tempService.detail_file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempService.detail_file_path),
      why_caption: tempService.why_caption ?? null,
      why_introduction: tempService.why_introduction ?? null,
      why_description: tempService.why_description ?? null,
      why_reason_list: tempService.why_reason_list ?? null,
      why_file_path: !tempService.why_file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempService.why_file_path),
      status: tempService.status,
      created_at: tempService.created_at,
      created_by: tempService.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.service.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempService.update(
        {
          client_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempService.id },
        },
      );
      retStr = true;
      const checkTemp = !tempService.file_path ? false : tempService.file_path.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(tempService.file_path, inputDetails.file_path);
      const checkTempD = !tempService.detail_file_path
        ? false
        : tempService.detail_file_path.includes("/temp");
      if (checkTempD)
        await customFileHelper.copyFile(
          tempService.detail_file_path,
          inputDetails.detail_file_path,
        );
      const checkTempW = !tempService.why_file_path
        ? false
        : tempService.why_file_path.includes("/temp");
      if (checkTempW)
        await customFileHelper.copyFile(tempService.why_file_path, inputDetails.why_file_path);
    }
  } else if (action == "edit") {
    let requestDetails = {
      name: tempService.name ?? null,
      description: tempService.description ?? null,
      caption_text: tempService.caption_text ?? null,
      file_path: !tempService.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempService.file_path),
      detail_file_path: !tempService.detail_file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempService.detail_file_path),
      slug_name: tempService.slug_name ?? null,
      why_caption: tempService.why_caption ?? null,
      why_introduction: tempService.why_introduction ?? null,
      why_description: tempService.why_description ?? null,
      why_reason_list: tempService.why_reason_list ?? null,
      why_file_path: !tempService.why_file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempService.why_file_path),
      status: tempService.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.service.update(requestDetails, {
      where: { id: tempService.service_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !tempService.file_path ? false : tempService.file_path.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempService.file_path, requestDetails.file_path);
      const checkTempD = !tempService.detail_file_path
        ? false
        : tempService.detail_file_path.includes("/temp");
      if (checkTempD)
        await customFileHelper.copyFile(
          tempService.detail_file_path,
          requestDetails.detail_file_path,
        );
      const checkTempW = !tempService.why_file_path
        ? false
        : tempService.why_file_path.includes("/temp");
      if (checkTempW)
        await customFileHelper.copyFile(tempService.why_file_path, requestDetails.why_file_path);
    }
  } else if (action == "delete") {
    const desRes = await model.service.destroy({
      where: { id: tempService.service_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
