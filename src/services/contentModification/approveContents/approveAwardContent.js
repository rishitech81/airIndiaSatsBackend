import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveAwardContent = async (action, tempAward, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.award.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = tempAward.award_title;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.award.findOne({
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
      uuid: tempAward.uuid ?? uuidv4(),
      award_title: tempAward.award_title ?? null,
      award_description: tempAward.award_description ?? null,
      website_link: tempAward.website_link ?? null,
      list_order: listOrder,
      slug_name: slugName,
      status: tempAward.status,
      created_at: tempAward.created_at,
      created_by: tempAward.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };

    const insRes = await model.award.create(inputDetails);
    if (insRes && insRes.id) {
      const awardImage = !tempAward.award_image ? null : JSON.parse(tempAward.award_image);
      if (awardImage && awardImage?.fileName) {
        const liOrder = await model.awardImage.max("list_order", {
          where: {
            award_id: insRes.id,
          },
        });
        const uploadImage = {
          award_id: awardImage.award_id ? awardImage.award_id : insRes.id,
          file_name: awardImage.file_name,
          file_path: !awardImage.fileLocation
            ? null
            : await customFileHelper.getOriginalPathFromTemp(awardImage.fileLocation),
          list_order: (liOrder ?? 0) + 1,
          created_by: awardImage.created_by ? awardImage.created_by : loginUserId,
          created_at: awardImage.created_at
            ? awardImage.created_at
            : await customDateTimeHelper.getCurrentDateTime(),
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        };
        const resi = await model.awardImage.create(uploadImage);
        if (resi && resi.id) {
          const checkTemp = !awardImage.fileLocation
            ? false
            : awardImage.fileLocation.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(awardImage.fileLocation, uploadImage.file_path);
        }
      }
      await model.tempAward.update(
        {
          award_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempAward.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      award_title: tempAward.award_title ?? null,
      award_description: tempAward.award_description ?? null,
      website_link: tempAward.website_link ?? null,
      slug_name: !tempAward.slug_name ? null : tempAward.slug_name,
      status: tempAward.status,
      updated_at: tempAward.updated_at
        ? tempAward.updated_at
        : await customDateTimeHelper.getCurrentDateTime(),
      updated_by: tempAward.updated_by ? tempAward.updated_by : loginUserId,
    };
    const [upRes] = await model.award.update(requestDetails, {
      where: { id: tempAward.award_id },
    });
    if (upRes > 0) {
      retStr = true;
      const awardImage = !tempAward.award_image ? null : JSON.parse(tempAward.award_image);
      if (awardImage && awardImage?.fileName) {
        const oldImage = await model.awardImage.findOne({
          attributes: ["id", "file_name", "created_by"],
          where: { award_id: tempAward.award_id },
        });
        if (oldImage.file_name != awardImage?.fileName) {
          const liOrder = await model.awardImage.max("list_order", {
            where: {
              award_id: tempAward.award_id,
            },
          });
          const uploadImage = {
            award_id: awardImage.award_id,
            file_name: awardImage.file_name,
            file_path: !awardImage.fileLocation
              ? null
              : await customFileHelper.getOriginalPathFromTemp(awardImage.fileLocation),
            list_order: (liOrder ?? 0) + 1,
            created_by: awardImage.created_by ? awardImage.created_by : loginUserId,
            created_at: awardImage.created_at
              ? awardImage.created_at
              : await customDateTimeHelper.getCurrentDateTime(),
          };
          const newImg = await model.awardImage.create(uploadImage);
          if (newImg && newImg.id > 0 && oldImage && oldImage.id > 0) {
            await model.awardImage.destroy({
              where: { award_id: awardImage.award_id, id: oldImage.id },
            });
          }
          const checkTemp = !awardImage.file_path ? false : awardImage.file_path.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(uploadImage.file_path, awardImage.file_path);
        }
      }
    }
  } else if (action == "delete") {
    const desRes = await model.award.destroy({
      where: { id: tempAward.award_id },
    });
    if (desRes > 0) {
      await model.awardImage.destroy({
        where: { award_id: tempAward.award_id },
      });
      retStr = true;
    }
  }
  return retStr;
};
