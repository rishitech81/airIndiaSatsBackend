import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveCredentialContent = async (action, tempCredential, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.credential.max("list_order");
    let listOrder = (totalRecord ?? 0) + 1;
    let inputDetails = {
      uuid: tempCredential.uuid ?? uuidv4(),
      title: !tempCredential.title ? null : tempCredential.title,
      credential_category_id: !tempCredential.credential_category_id
        ? null
        : tempCredential.credential_category_id,
      file_path: !tempCredential.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCredential.file_path),
      list_order: listOrder,
      status: !tempCredential.status ? null : tempCredential.status,
      created_at: tempCredential.created_at,
      created_by: tempCredential.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.credential.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempCredential.update(
        {
          credential_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempCredential.id },
        },
      );
      retStr = true;
      const checkTemp = !tempCredential.file_path
        ? false
        : tempCredential.file_path.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempCredential.file_path, inputDetails.file_path);
    }
  } else if (action == "edit") {
    let requestDetails = {
      title: !tempCredential.title ? null : tempCredential.title,
      credential_category_id: !tempCredential.credential_category_id
        ? null
        : tempCredential.credential_category_id,
      file_path: !tempCredential.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCredential.file_path),
      status: !tempCredential.status ? null : tempCredential.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.credential.update(requestDetails, {
      where: { id: tempCredential.credential_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !tempCredential.file_path
        ? false
        : tempCredential.file_path.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempCredential.file_path, requestDetails.file_path);
    }
  } else if (action == "delete") {
    const desRes = await model.credential.destroy({
      where: { id: tempCredential.credential_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
