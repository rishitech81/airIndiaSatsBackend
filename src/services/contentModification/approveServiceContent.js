import model from "../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveServiceContent = async (action, tempService, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.service.max("list_order");
    let listOrder = (totalRecord ?? 0) + 1;

    const inputDetails = {
      uuid: tempService.uuid ?? uuidv4(),
      name: tempService.name ?? null,
      description: tempService.description ?? null,
      caption_text: tempService.caption_text ?? null,
      file_path: !tempService.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempService.file_path),
      list_order: listOrder,
      slug_name: slugName,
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
    }
  } else if (action == "edit") {
    let requestDetails = {
      name: tempService.name ?? null,
      description: tempService.description ?? null,
      caption_text: tempService.caption_text ?? null,
      file_path: !tempService.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempService.file_path),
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
