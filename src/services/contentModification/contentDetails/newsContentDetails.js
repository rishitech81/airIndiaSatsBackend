import model from "../../../models/index.js";

export const newsContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "news_id",
    "uuid",
    "title",
    "type",
    "short_description",
    "description",
    "website_link",
    "status",
    "list_order",
    "published_at",
    "earlier_data",
    "news_image",
  ];
  //news_images
  const tempNews = await model.tempNews.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempNews ?? {};
    let newsImage = tempNews.dataValues.news_image
      ? JSON.parse(tempNews.dataValues.news_image)
      : {};
    resultData.changes_data.dataValues.news_images = [
      { image_id: "", file_name: "", file_path: "" },
    ];
    if (newsImage) {
      resultData.changes_data.dataValues.news_images[0].image_id = newsImage?.id ?? "";
      resultData.changes_data.dataValues.news_images[0].file_name = newsImage?.file_name ?? "";
      resultData.changes_data.dataValues.news_images[0].file_path =
        newsImage && newsImage?.file_path
          ? newsImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    delete resultData.changes_data.dataValues.news_image;
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempNews ?? {};
    let newsImage = tempNews.dataValues.news_image
      ? JSON.parse(tempNews.dataValues.news_image)
      : {};
    resultData.changes_data.dataValues.news_images = [
      { image_id: "", file_name: "", file_path: "" },
    ];
    if (newsImage) {
      resultData.changes_data.dataValues.news_images[0].image_id = newsImage?.id ?? "";
      resultData.changes_data.dataValues.news_images[0].file_name = newsImage?.file_name ?? "";
      resultData.changes_data.dataValues.news_images[0].file_path =
        newsImage && newsImage?.file_path
          ? newsImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    delete resultData.changes_data.dataValues.news_image;
    resultData.previous_data = tempNews.dataValues.earlier_data
      ? JSON.parse(tempNews.dataValues.earlier_data)
      : {};
    resultData.previous_data.news_images = [{ image_id: "", file_name: "", file_path: "" }];
    if (resultData.previous_data && resultData.previous_data.newsImages) {
      resultData.previous_data.news_images[0].image_id =
        resultData.previous_data.newsImages &&
        resultData.previous_data.newsImages[0] &&
        resultData.previous_data.newsImages[0]?.id
          ? resultData.previous_data.newsImages[0]?.id
          : "";
      resultData.previous_data.news_images[0].file_name =
        resultData.previous_data.newsImages &&
        resultData.previous_data.newsImages[0] &&
        resultData.previous_data.newsImages[0]?.file_name
          ? resultData.previous_data.newsImages[0]?.file_name
          : "";
      resultData.previous_data.news_images[0].file_path =
        resultData.previous_data.newsImages &&
        resultData.previous_data.newsImages[0] &&
        resultData.previous_data.newsImages[0].file_path
          ? resultData.previous_data.newsImages[0].file_path.replace("public/uploads/", "public/")
          : "";
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.news_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
      delete resultData.previous_data.newsImages;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempNews ?? {};
    let newsImage = tempNews.dataValues.news_image
      ? JSON.parse(tempNews.dataValues.news_image)
      : {};
    resultData.previous_data.dataValues.news_images = [
      { image_id: "", file_name: "", file_path: "" },
    ];
    if (newsImage) {
      resultData.previous_data.dataValues.news_images[0].image_id = newsImage?.id ?? "";
      resultData.previous_data.dataValues.news_images[0].file_name = newsImage?.file_name ?? "";
      resultData.previous_data.dataValues.news_images[0].file_path =
        newsImage && newsImage?.file_path
          ? newsImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    resultData.previous_data.temp_id = tempId;
    resultData.previous_data.news_id = resultData.previous_data.id;
    delete resultData.previous_data.id;
    delete resultData.previous_data.dataValues.news_image;
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.dataValues.earlier_data)
    delete resultData.changes_data.dataValues.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
