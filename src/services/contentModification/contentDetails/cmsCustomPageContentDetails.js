import model from "../../../models/index.js";
import { col, fn } from "sequelize";

export const cmsCustomPageContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "custom_page_id",
    "uuid",
    "page_menu",
    "page_title",
    "slug_name",
    "display_text",
    [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    "blone_caption_text",
    "blone_title",
    "blone_short_quotes",
    "blone_description",
    "blone_feature_list",
    [fn("REPLACE", col("blone_file_rec"), `public/uploads/`, `public/`), "blone_file_rec"],
    [fn("REPLACE", col("blone_file_sqa_up"), `public/uploads/`, `public/`), "blone_file_sqa_up"],
    [fn("REPLACE", col("blone_file_sqa_dn"), `public/uploads/`, `public/`), "blone_file_sqa_dn"],
    [fn("REPLACE", col("bltwo_strip_file"), `public/uploads/`, `public/`), "bltwo_strip_file"],
    "blthree_caption_text",
    "blthree_title",
    "blthree_description",
    "blthree_feature_list",
    "blfour_caption_text",
    "blfour_title",
    "blfour_description",
    "blfour_feature_list",
    [fn("REPLACE", col("blfour_file"), `public/uploads/`, `public/`), "blfour_file"],
    "blfive_title",
    "blfive_description",
    "blfive_feature_list",
    "status",
    "created_at",
    "earlier_data",
  ];

  const tempCmsCustomPage = await model.tempCmsCustomPage.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempCmsCustomPage ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempCmsCustomPage ?? {};
    resultData.previous_data = tempCmsCustomPage.earlier_data
      ? JSON.parse(tempCmsCustomPage.earlier_data)
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.file_path = resultData.previous_data.file_path.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.blone_file_rec = resultData.previous_data.blone_file_rec.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.blone_file_sqa_up =
        resultData.previous_data.blone_file_sqa_up.replace("public/uploads/", "public/");
      resultData.previous_data.blone_file_sqa_dn =
        resultData.previous_data.blone_file_sqa_dn.replace("public/uploads/", "public/");
      resultData.previous_data.bltwo_strip_file = resultData.previous_data.bltwo_strip_file.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.blfour_file = resultData.previous_data.blfour_file.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.custom_page_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempCmsCustomPage ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
