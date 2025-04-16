import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveBlogContent = async (action, tempBlog, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.blog.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = tempBlog.blog_title;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.blog.findOne({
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
      uuid: tempBlog.uuid ?? uuidv4(),
      blog_title: tempBlog.blog_title ?? null,
      blog_short_description: tempBlog.blog_short_description ?? null,
      blog_description: tempBlog.blog_description ?? null,
      website_link: tempBlog.website_link ?? null,
      published_at: !tempBlog.published_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempBlog.published_at, "YYYY-MM-DD HH:mm:ss"),
      list_order: listOrder,
      slug_name: slugName,
      status: tempBlog.status,
      created_at: tempBlog.created_at,
      created_by: tempBlog.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const insRes = await model.blog.create(inputDetails);
    if (insRes && insRes.id) {
      const blogImage = !tempBlog.blog_image ? null : JSON.parse(tempBlog.blog_image);
      if (blogImage && blogImage?.fileName) {
        const liOrder = await model.blogImage.max("list_order", {
          where: {
            blog_id: insRes.id,
          },
        });
        const uploadImage = {
          blog_id: blogImage.blog_id ? blogImage.blog_id : insRes.id,
          file_name: blogImage.file_name,
          file_path: !blogImage.fileLocation
            ? null
            : await customFileHelper.getOriginalPathFromTemp(blogImage.fileLocation),
          list_order: (liOrder ?? 0) + 1,
          created_by: blogImage.created_by ? blogImage.created_by : loginUserId,
          created_at: blogImage.created_at
            ? blogImage.created_at
            : await customDateTimeHelper.getCurrentDateTime(),
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        };
        const resi = await model.blogImage.create(uploadImage);
        if (resi && resi.id) {
          const checkTemp = !blogImage.fileLocation
            ? false
            : blogImage.fileLocation.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(blogImage.fileLocation, uploadImage.file_path);
        }
      }
      await model.tempBlog.update(
        {
          blog_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempBlog.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      blog_title: tempBlog.blog_title ?? null,
      blog_short_description: tempBlog.blog_short_description ?? null,
      blog_description: tempBlog.blog_description ?? null,
      website_link: tempBlog.website_link ?? null,
      published_at: !tempBlog.published_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempBlog.published_at, "YYYY-MM-DD HH:mm:ss"),
      slug_name: !tempBlog.slug_name ? null : tempBlog.slug_name,
      status: tempBlog.status,
      updated_at: tempBlog.updated_at
        ? tempBlog.updated_at
        : await customDateTimeHelper.getCurrentDateTime(),
      updated_by: tempBlog.updated_by ? tempBlog.updated_by : loginUserId,
    };
    const [upRes] = await model.blog.update(requestDetails, {
      where: { id: tempBlog.blog_id },
    });
    if (upRes > 0) {
      retStr = true;
      const blogImage = !tempBlog.blog_image ? null : JSON.parse(tempBlog.blog_image);
      if (blogImage && blogImage?.fileName) {
        const oldImage = await model.blogImage.findOne({
          //attributes: ["id", "file_name", "created_by"],
          where: { blog_id: tempBlog.blog_id },
        });
        if (oldImage.file_name != blogImage?.fileName) {
          const liOrder = await model.blogImage.max("list_order", {
            where: {
              blog_id: tempBlog.blog_id,
            },
          });
          const uploadImage = {
            blog_id: blogImage.blog_id,
            file_name: blogImage.file_name,
            file_path: !blogImage.fileLocation
              ? null
              : await customFileHelper.getOriginalPathFromTemp(blogImage.fileLocation),
            list_order: (liOrder ?? 0) + 1,
            created_by: blogImage.created_by ? blogImage.created_by : loginUserId,
            created_at: blogImage.created_at
              ? blogImage.created_at
              : await customDateTimeHelper.getCurrentDateTime(),
          };
          const newImg = await model.blogImage.create(uploadImage);
          if (newImg && newImg.id > 0 && oldImage && oldImage.id > 0) {
            await model.blogImage.destroy({
              where: { blog_id: blogImage.blog_id, id: oldImage.id },
            });
          }
          const checkTemp = !blogImage.file_path ? false : blogImage.file_path.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(uploadImage.file_path, blogImage.file_path);
        }
      }
    }
  } else if (action == "delete") {
    const desRes = await model.blog.destroy({
      where: { id: tempBlog.blog_id },
    });
    if (desRes > 0) {
      await model.blogImage.destroy({
        where: { blog_id: tempBlog.blog_id },
      });
      retStr = true;
    }
  }
  return retStr;
};
