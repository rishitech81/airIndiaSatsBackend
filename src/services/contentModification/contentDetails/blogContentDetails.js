import model from "../../../models/index.js";

export const blogContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "blog_id",
    "uuid",
    "blog_title",
    "blog_short_description",
    "blog_description",
    "published_at",
    "website_link",
    "status",
    "list_order",
    "created_at",
    "earlier_data",
    "blog_image",
  ];
  //blog_images
  const tempBlog = await model.tempBlog.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempBlog ?? {};
    let blogImage = tempBlog.dataValues.blog_image
      ? JSON.parse(tempBlog.dataValues.blog_image)
      : {};
    resultData.changes_data.dataValues.blog_images = [
      { image_id: "", file_name: "", file_path: "" },
    ];
    if (blogImage) {
      resultData.changes_data.dataValues.blog_images[0].image_id = blogImage?.id ?? "";
      resultData.changes_data.dataValues.blog_images[0].file_name = blogImage?.file_name ?? "";
      resultData.changes_data.dataValues.blog_images[0].file_path =
        blogImage && blogImage?.file_path
          ? blogImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    delete resultData.changes_data.dataValues.blog_image;
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempBlog ?? {};
    let blogImage = tempBlog.dataValues.blog_image
      ? JSON.parse(tempBlog.dataValues.blog_image)
      : {};
    resultData.changes_data.dataValues.blog_images = [
      { image_id: "", file_name: "", file_path: "" },
    ];
    if (blogImage) {
      resultData.changes_data.dataValues.blog_images[0].image_id = blogImage?.id ?? "";
      resultData.changes_data.dataValues.blog_images[0].file_name = blogImage?.file_name ?? "";
      resultData.changes_data.dataValues.blog_images[0].file_path =
        blogImage && blogImage?.file_path
          ? blogImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    delete resultData.changes_data.dataValues.blog_image;
    resultData.previous_data = tempBlog.dataValues.earlier_data
      ? JSON.parse(tempBlog.dataValues.earlier_data)
      : {};
    resultData.previous_data.blog_images = [{ image_id: "", file_name: "", file_path: "" }];
    if (resultData.previous_data && resultData.previous_data.blogImages) {
      resultData.previous_data.blog_images[0].image_id =
        resultData.previous_data.blogImages &&
        resultData.previous_data.blogImages[0] &&
        resultData.previous_data.blogImages[0]?.id
          ? resultData.previous_data.blogImages[0]?.id
          : "";
      resultData.previous_data.blog_images[0].file_name =
        resultData.previous_data.blogImages &&
        resultData.previous_data.blogImages[0] &&
        resultData.previous_data.blogImages[0]?.file_name
          ? resultData.previous_data.blogImages[0]?.file_name
          : "";
      resultData.previous_data.blog_images[0].file_path =
        resultData.previous_data.blogImages &&
        resultData.previous_data.blogImages[0] &&
        resultData.previous_data.blogImages[0].file_path
          ? resultData.previous_data.blogImages[0].file_path.replace("public/uploads/", "public/")
          : "";
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.blog_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
      delete resultData.previous_data.blogImages;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempBlog ?? {};
    let blogImage = tempBlog.dataValues.blog_image
      ? JSON.parse(tempBlog.dataValues.blog_image)
      : {};
    resultData.previous_data.dataValues.blog_images = [
      { image_id: "", file_name: "", file_path: "" },
    ];
    if (blogImage) {
      resultData.previous_data.dataValues.blog_images[0].image_id = blogImage?.id ?? "";
      resultData.previous_data.dataValues.blog_images[0].file_name = blogImage?.file_name ?? "";
      resultData.previous_data.dataValues.blog_images[0].file_path =
        blogImage && blogImage?.file_path
          ? blogImage.file_path.replace("public/uploads/", "public/")
          : "";
    }
    resultData.previous_data.temp_id = tempId;
    resultData.previous_data.blog_id = resultData.previous_data.id;
    delete resultData.previous_data.id;
    delete resultData.previous_data.dataValues.blog_image;
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.dataValues.earlier_data)
    delete resultData.changes_data.dataValues.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
