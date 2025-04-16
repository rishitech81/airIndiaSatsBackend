import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveNewsContent = async (action, tempNews, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalNews = await model.news.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = tempNews.title;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.news.findOne({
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
    let listOrder = (totalNews ?? 0) + 1;

    const inputDetails = {
      uuid: tempNews.uuid ?? uuidv4(),
      title: tempNews.title ?? null,
      type: tempNews.type ?? null,
      short_description: tempNews.short_description ?? null,
      description: tempNews.description ?? null,
      website_link: tempNews.website_link ?? null,
      list_order: listOrder,
      slug_name: slugName,
      status: tempNews.status,
      published_at: !tempNews.published_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempNews.published_at, "YYYY-MM-DD HH:mm:ss"),
      created_at: tempNews.created_at,
      created_by: tempNews.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const insRes = await model.news.create(inputDetails);
    if (insRes && insRes.id) {
      const newsImage = !tempNews.news_image ? null : JSON.parse(tempNews.news_image);
      if (newsImage && newsImage?.fileName) {
        const liOrder = await model.newsImage.max("list_order", {
          where: {
            news_id: insRes.id,
          },
        });
        const uploadImage = {
          news_id: newsImage.news_id ? newsImage.news_id : insRes.id,
          file_name: newsImage.file_name,
          file_path: !newsImage.fileLocation
            ? null
            : await customFileHelper.getOriginalPathFromTemp(newsImage.fileLocation),
          list_order: (liOrder ?? 0) + 1,
          created_by: newsImage.created_by ? newsImage.created_by : loginUserId,
          created_at: newsImage.created_at
            ? newsImage.created_at
            : await customDateTimeHelper.getCurrentDateTime(),
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        };
        const resi = await model.newsImage.create(uploadImage);
        if (resi && resi.id) {
          const checkTemp = !newsImage.fileLocation
            ? false
            : newsImage.fileLocation.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(newsImage.fileLocation, uploadImage.file_path);
        }
      }
      await model.tempNews.update(
        {
          news_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempNews.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      title: tempNews.title ?? null,
      type: tempNews.type ?? null,
      short_description: tempNews.short_description ?? null,
      description: tempNews.description ?? null,
      website_link: tempNews.website_link ?? null,
      slug_name: !tempNews.slug_name ? null : tempNews.slug_name,
      status: tempNews.status,
      updated_at: tempNews.updated_at
        ? tempNews.updated_at
        : await customDateTimeHelper.getCurrentDateTime(),
      updated_by: tempNews.updated_by ? tempNews.updated_by : loginUserId,
    };
    const [upRes] = await model.news.update(requestDetails, {
      where: { id: tempNews.news_id },
    });
    if (upRes > 0) {
      retStr = true;
      const newsImage = !tempNews.news_image ? null : JSON.parse(tempNews.news_image);
      if (newsImage && newsImage?.fileName) {
        const oldImage = await model.newsImage.findOne({
          attributes: ["id", "file_name", "created_by"],
          where: { news_id: tempNews.news_id },
        });
        if (oldImage.file_name != newsImage?.fileName) {
          const liOrder = await model.newsImage.max("list_order", {
            where: {
              news_id: tempNews.news_id,
            },
          });
          const uploadImage = {
            news_id: newsImage.news_id,
            file_name: newsImage.file_name,
            file_path: !newsImage.fileLocation
              ? null
              : await customFileHelper.getOriginalPathFromTemp(newsImage.fileLocation),
            list_order: (liOrder ?? 0) + 1,
            created_by: newsImage.created_by ? newsImage.created_by : loginUserId,
            created_at: newsImage.created_at
              ? newsImage.created_at
              : await customDateTimeHelper.getCurrentDateTime(),
          };
          const newImg = await model.newsImage.create(uploadImage);
          if (newImg && newImg.id > 0 && oldImage && oldImage.id > 0) {
            await model.newsImage.destroy({
              where: { news_id: newsImage.news_id, id: oldImage.id },
            });
          }
          const checkTemp = !newsImage.file_path ? false : newsImage.file_path.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(uploadImage.file_path, newsImage.file_path);
        }
      }
    }
  } else if (action == "delete") {
    const desRes = await model.news.destroy({
      where: { id: tempNews.news_id },
    });
    if (desRes > 0) {
      await model.newsImage.destroy({
        where: { news_id: tempNews.news_id },
      });
      retStr = true;
    }
  }
  return retStr;
};
