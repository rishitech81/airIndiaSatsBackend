import model from "../../../models/index.js";
import { col, fn } from "sequelize";

export const galleryContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "gallery_id",
    "uuid",
    "file_name",
    "file_type",
    "title",
    [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    "status",
    "list_order",
    "created_at",
    "earlier_data",
  ];

  const tempGallery = await model.tempGallery.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempGallery ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempGallery ?? {};
    resultData.previous_data = tempGallery.earlier_data ? JSON.parse(tempGallery.earlier_data) : {};
    if (resultData.previous_data) {
      resultData.previous_data.file_path = resultData.previous_data.file_path.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.gallery_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempGallery ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
