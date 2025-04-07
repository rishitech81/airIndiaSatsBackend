import model from "../../models/index.js";

export const awardContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "award_id",
    "uuid",
    ["award_title", "title"],
    ["award_description", "description"],
    "website_link",
    "status",
    "list_order",
    "created_at",
    "earlier_data",
    "award_image",
  ];
  //award_images
  const tempAward = await model.tempAward.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempAward ?? {};
    let awardImage = tempAward.award_image ? JSON.parse(tempAward.award_image) : {};
    resultData.changes_data.award_images = [{ image_id: "", file_name: "", file_path: "" }];
    if (awardImage) {
      resultData.changes_data.award_images[0].image_id = awardImage?.id ?? "";
      resultData.changes_data.award_images[0].file_name = awardImage?.file_name ?? "";
      resultData.changes_data.award_images[0].file_path =
        awardImage && awardImage?.file_path
          ? awardImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    delete tempAward.award_image;
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempAward ?? {};
    let awardImage = tempAward.award_image ? JSON.parse(tempAward.award_image) : {};
    resultData.changes_data.award_images = [{ image_id: "", file_name: "", file_path: "" }];
    if (awardImage) {
      resultData.changes_data.award_images[0].image_id = awardImage?.id ?? "";
      resultData.changes_data.award_images[0].file_name = awardImage?.file_name ?? "";
      resultData.changes_data.award_images[0].file_path =
        awardImage && awardImage?.file_path
          ? awardImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    delete tempAward.award_image;
    resultData.previous_data = tempAward.earlier_data ? JSON.parse(tempAward.earlier_data) : {};
    resultData.previous_data.award_images = [{ image_id: "", file_name: "", file_path: "" }];
    resultData.previous_data.title = resultData?.previous_data?.award_title ?? "";
    resultData.previous_data.description = resultData?.previous_data?.award_description ?? "";
    delete resultData?.previous_data?.award_title;
    delete resultData?.previous_data?.award_description;
    if (resultData.previous_data && resultData.previous_data.awardImages) {
      resultData.previous_data.award_images[0].image_id =
        resultData.previous_data.awardImages &&
        resultData.previous_data.awardImages[0] &&
        resultData.previous_data.awardImages[0]?.id
          ? resultData.previous_data.awardImages[0]?.id
          : "";
      resultData.previous_data.award_images[0].file_name =
        resultData.previous_data.awardImages &&
        resultData.previous_data.awardImages[0] &&
        resultData.previous_data.awardImages[0]?.file_name
          ? resultData.previous_data.awardImages[0]?.file_name
          : "";
      resultData.previous_data.award_images[0].file_path =
        resultData.previous_data.awardImages &&
        resultData.previous_data.awardImages[0] &&
        resultData.previous_data.awardImages[0].file_path
          ? resultData.previous_data.awardImages[0].file_path.replace("public/uploads/", "public/")
          : "";
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.award_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
      delete tempAward.awardImages;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempAward ?? {};
    let awardImage = tempAward.award_image ? JSON.parse(tempAward.award_image) : {};
    resultData.previous_data.award_images = [{ image_id: "", file_name: "", file_path: "" }];
    resultData.previous_data.title = resultData?.previous_data?.award_title ?? "";
    resultData.previous_data.description = resultData?.previous_data?.award_description ?? "";
    delete resultData?.previous_data?.award_title;
    delete resultData?.previous_data?.award_description;
    if (awardImage) {
      resultData.previous_data.award_images[0].image_id = awardImage?.id ?? "";
      resultData.previous_data.award_images[0].file_name = awardImage?.file_name ?? "";
      resultData.previous_data.award_images[0].file_path =
        awardImage && awardImage?.file_path
          ? awardImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    delete tempAward.award_image;
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
