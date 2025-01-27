import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper,customFileHelper} from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * editNews
 * @param req
 * @param res
 */
export const editNews = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const newsId = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination+'/'+fileName : "";
    }

    if (!newsId) {
      if(fileDetails.path)
        customFileHelper.customFileUnlink(fs,fileDetails.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    
    // check for news id existance in table
    const isExistsNews = await model.news.findOne({
      attributes: ["id", "slug_name", "created_by"],
      where: {
        id: newsId,
      },
    });

    if (!isExistsNews) {
      if(fileDetails.path)
        customFileHelper.customFileUnlink(fs,fileDetails.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    
    const whl = true;
    let slugName = "";
    let rslug = reqBody.title;
    let regenarate = false;
    if(isExistsNews.title!=rslug){
      while (whl) {
        const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
        // check for slug name existance in tag category table
        const isExists = await model.news.findOne({
          where: {slug_name: generatedSlug },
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
    } else {
      slugName = isExistsNews.slug_name;
    }

    // add details
    let newsDetails = {
      title: reqBody.title,
      type: reqBody.type,
      short_description: reqBody.type??null,
      description: reqBody.description??null,
      slug_name: slugName,
      website_link: reqBody.website_link,
      status: reqBody.status,
      published_at: await customDateTimeHelper.changeDateFormat(reqBody.published_at,'YYYY-MM-DD HH:mm:ss'),
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [newsInformation] = await model.news.update(newsDetails, {
      where: { id: newsId },
    });

    if (newsInformation > 0) {
      if (fileName) {
        const oldImage = await model.newsImage.findOne({
          attributes: ["id", "created_by"],
          where:{"news_id":newsId}
        });
        const liOrder = await model.newsImage.max("list_order", {
          where: {
            news_id: newsInformation.id,
          },
        });
        const uploadImage = {
          news_id: newsId,
          file_name: fileName,
          file_path: fileLocation,
          list_order: (liOrder??0)+1,
          created_by: loginUserId,
          created_at: await customDateTimeHelper.getCurrentDateTime(),
        };
        const newImg = await model.newsImage.create(uploadImage);
        if (newImg && newImg.id > 0 && oldImage && oldImage.id>0) {
          const desRes = await model.newsImage.destroy({
            where: { news_id: newsId, id:oldImage.id},
          });
          if(desRes && oldImage.file_path){
            customFileHelper.customFileUnlink(fs,oldImage.file_path);
          }
        }
      }
      res.ok({
        message: res.__("success"),
      });
    } else {
      if(fileDetails.path)
        customFileHelper.customFileUnlink(fs,fileDetails.path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    if(req.file)
      customFileHelper.customFileUnlink(fs,file.path);
    next(error);
  }
};
