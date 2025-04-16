import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveGalleryContent = async (action, tempGallery, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.gallery.max("list_order");
    let listOrder = (totalRecord ?? 0) + 1;

    const inputDetails = {
      uuid: tempGallery.uuid ?? uuidv4(),
      file_name: tempGallery.file_name ?? null,
      title: tempGallery.title ?? null,
      file_type: tempGallery.file_type ?? null,
      file_path: !tempGallery.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempGallery.file_path),
      list_order: listOrder,
      status: tempGallery.status,
      created_at: tempGallery.created_at,
      created_by: tempGallery.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.gallery.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempGallery.update(
        {
          gallery_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempGallery.id },
        },
      );
      retStr = true;
      const checkTemp = !tempGallery.file_path ? false : tempGallery.file_path.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(tempGallery.file_path, inputDetails.file_path);
    }
  } else if (action == "edit") {
    let requestDetails = {
      file_name: tempGallery.file_name ?? null,
      title: tempGallery.title ?? null,
      file_type: tempGallery.file_type ?? null,
      file_path: !tempGallery.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempGallery.file_path),
      status: tempGallery.status,
      updated_at: tempGallery.updated_at ?? (await customDateTimeHelper.getCurrentDateTime()),
      updated_by: tempGallery.updated_by ?? loginUserId,
    };
    const [upRes] = await model.gallery.update(requestDetails, {
      where: { id: tempGallery.gallery_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !tempGallery.file_path ? false : tempGallery.file_path.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempGallery.file_path, requestDetails.file_path);
    }
  } else if (action == "delete") {
    const desRes = await model.gallery.destroy({
      where: { id: tempGallery.gallery_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
