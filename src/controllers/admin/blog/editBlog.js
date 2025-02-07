import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper} from "../../../helpers/index.js";
import { StatusError, envs } from "../../../config/index.js";
import { Op } from "sequelize";
import fs from "fs";

/**
 * editBlog
 * @param req
 * @param res
 */
export const editBlog = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const loginUserId = req.userDetails.userId;
    const blogId = reqBody.id ? reqBody.id : "";
    let fileLocation = "";
    let fileName = "";
    if (req.file) {
      const fileDetails = req.file;
      fileName = fileDetails.filename ? fileDetails.filename : "";
      fileLocation = fileDetails.destination ? fileDetails.destination+'/'+fileName : "";
    }

    if (!blogId) {
      if(req.file.path)
        customFileHelper.customFileUnlink(fs,req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    
    // check for blog id existance in table
    const isExistsRecord = await model.blog.findOne({
      attributes: ["id","blog_title","slug_name", "created_by"],
      where: {
        id: blogId,
      },
    });

    if (!isExistsRecord) {
      if(req.file.path)
        customFileHelper.customFileUnlink(fs,req.file.path);
      throw StatusError.badRequest(res.__("Invalid id"));
    }
    
    const whl = true;
    let slugName = "";
    let rslug = reqBody.title;
    let regenarate = false;
    if(isExistsRecord.blog_title!=rslug){
      while (whl) {
        const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
        // check for slug name existance in tag category table
        const isExists = await model.blog.findOne({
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
      slugName = isExistsRecord.slug_name;
    }

    // add details
    let reqDetails = {
      blog_title: reqBody.title,
      blog_short_description: reqBody.short_description??null,
      blog_description: reqBody.description??null,
      slug_name: slugName,
      website_link: reqBody.website_link,
      status: reqBody.status,
      published_at: await customDateTimeHelper.changeDateFormat(reqBody.published_at,'YYYY-MM-DD HH:mm:ss'),
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upResp] = await model.blog.update(reqDetails, {
      where: { id: blogId },
    });

    if (upResp > 0) {
      if (fileName) {
        const oldImage = await model.blogImage.findOne({
          attributes: ["id", "created_by"],
          where:{"blog_id":blogId}
        });
        const liOrder = await model.blogImage.max("list_order", {
          where: {
            blog_id: blogId,
          },
        });
        const uploadImage = {
          blog_id: blogId,
          file_name: fileName,
          file_path: fileLocation,
          list_order: (liOrder??0)+1,
          created_by: loginUserId,
          created_at: await customDateTimeHelper.getCurrentDateTime(),
        };
        const newImg = await model.blogImage.create(uploadImage);
        if (newImg && newImg.id > 0 && oldImage && oldImage.id>0) {
          const desRes = await model.blogImage.destroy({
            where: { blog_id: blogId, id:oldImage.id},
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
      if(req.file.path)
        customFileHelper.customFileUnlink(fs,req.file.path);
      throw StatusError.badRequest(res.__("SomeThingWentWrong"));
    }
  } catch (error) {
    if(req.file)
      customFileHelper.customFileUnlink(fs,req.file.path);
    next(error);
  }
};
