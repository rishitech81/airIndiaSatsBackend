import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveCmsCustomPageContent = async (action, tempCmsCustomPage, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const whl = true;
    let slugName = "";
    let rslug = tempCmsCustomPage.page_menu;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in table
      const isExists = await model.cmsCustomPage.findOne({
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

    let inputDetails = {
      uuid: tempCmsCustomPage.uuid ?? uuidv4(),
      page_menu: tempCmsCustomPage.page_menu,
      page_title: tempCmsCustomPage.page_title,
      slug_name: slugName,
      meta: tempCmsCustomPage.meta,
      display_text: tempCmsCustomPage.display_text,
      file_path: !tempCmsCustomPage.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.file_path),
      blone_caption_text: !tempCmsCustomPage.blone_caption_text
        ? null
        : tempCmsCustomPage.blone_caption_text,
      blone_title: !tempCmsCustomPage.blone_title ? null : tempCmsCustomPage.blone_title,
      blone_short_quotes: !tempCmsCustomPage.blone_short_quotes
        ? null
        : tempCmsCustomPage.blone_short_quotes,
      blone_description: !tempCmsCustomPage.blone_description
        ? null
        : tempCmsCustomPage.blone_description,
      blone_feature_list: !tempCmsCustomPage.blone_feature_list
        ? null
        : tempCmsCustomPage.blone_feature_list,
      blone_file_rec: !tempCmsCustomPage.blone_file_rec
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.blone_file_rec),
      blone_file_sqa_up: !tempCmsCustomPage.blone_file_sqa_up
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.blone_file_sqa_up),
      blone_file_sqa_dn: !tempCmsCustomPage.blone_file_sqa_dn
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.blone_file_sqa_dn),
      bltwo_strip_file: !tempCmsCustomPage.bltwo_strip_file
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.bltwo_strip_file),
      blthree_caption_text: !tempCmsCustomPage.blthree_caption_text
        ? null
        : tempCmsCustomPage.blthree_caption_text,
      blthree_title: !tempCmsCustomPage.blthree_title ? null : tempCmsCustomPage.blthree_title,
      blthree_description: !tempCmsCustomPage.blthree_description
        ? null
        : tempCmsCustomPage.blthree_description,
      blthree_feature_list: !tempCmsCustomPage.blthree_feature_list
        ? null
        : tempCmsCustomPage.blthree_feature_list,
      blfour_caption_text: !tempCmsCustomPage.blfour_caption_text
        ? null
        : tempCmsCustomPage.blfour_caption_text,
      blfour_title: !tempCmsCustomPage.blfour_title ? null : tempCmsCustomPage.blfour_title,
      blfour_description: !tempCmsCustomPage.blfour_description
        ? null
        : tempCmsCustomPage.blfour_description,
      blfour_feature_list: !tempCmsCustomPage.blfour_feature_list
        ? null
        : tempCmsCustomPage.blfour_feature_list,
      blfour_file: !tempCmsCustomPage.blfour_file
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.blfour_file),
      blfive_title: !tempCmsCustomPage.blfive_title ? null : tempCmsCustomPage.blfive_title,
      blfive_description: !tempCmsCustomPage.blfive_description
        ? null
        : tempCmsCustomPage.blfive_description,
      blfive_feature_list: !tempCmsCustomPage.blfive_feature_list
        ? null
        : tempCmsCustomPage.blfive_feature_list,
      status: !tempCmsCustomPage.status ? null : tempCmsCustomPage.status,
      created_at: tempCmsCustomPage.created_at,
      created_by: tempCmsCustomPage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.cmsCustomPage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempCmsCustomPage.update(
        {
          custom_page_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempCmsCustomPage.id },
        },
      );
      retStr = true;
      const checkTemp = !tempCmsCustomPage.file_path
        ? false
        : tempCmsCustomPage.file_path.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempCmsCustomPage.file_path, inputDetails.file_path);
      const checkRecTemp = !tempCmsCustomPage.blone_file_rec
        ? false
        : tempCmsCustomPage.blone_file_rec.includes("/temp");
      if (checkRecTemp)
        await customFileHelper.copyFile(
          tempCmsCustomPage.blone_file_rec,
          inputDetails.blone_file_rec,
        );
      const checkSqaUpTemp = !tempCmsCustomPage.blone_file_sqa_up
        ? false
        : tempCmsCustomPage.blone_file_sqa_up.includes("/temp");
      if (checkSqaUpTemp)
        await customFileHelper.copyFile(
          tempCmsCustomPage.blone_file_sqa_up,
          inputDetails.blone_file_sqa_up,
        );
      const checkSqaDnTemp = !tempCmsCustomPage.blone_file_sqa_dn
        ? false
        : tempCmsCustomPage.blone_file_sqa_dn.includes("/temp");
      if (checkSqaDnTemp)
        await customFileHelper.copyFile(
          tempCmsCustomPage.blone_file_sqa_dn,
          inputDetails.blone_file_sqa_dn,
        );
      const checkStripTemp = !tempCmsCustomPage.bltwo_strip_file
        ? false
        : tempCmsCustomPage.bltwo_strip_file.includes("/temp");
      if (checkStripTemp)
        await customFileHelper.copyFile(
          tempCmsCustomPage.bltwo_strip_file,
          inputDetails.bltwo_strip_file,
        );
      const checkFourTemp = !tempCmsCustomPage.blfour_file
        ? false
        : tempCmsCustomPage.blfour_file.includes("/temp");
      if (checkFourTemp)
        await customFileHelper.copyFile(tempCmsCustomPage.blfour_file, inputDetails.blfour_file);
    }
  } else if (action == "edit") {
    let requestDetails = {
      page_menu: tempCmsCustomPage.page_menu,
      page_title: tempCmsCustomPage.page_title,
      meta: tempCmsCustomPage.meta,
      slug_name: tempCmsCustomPage.slug_name,
      status: tempCmsCustomPage.status,
      display_text: tempCmsCustomPage.display_text,
      file_path: !tempCmsCustomPage.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.file_path),

      blone_caption_text: !tempCmsCustomPage.blone_caption_text
        ? null
        : tempCmsCustomPage.blone_caption_text,
      blone_title: !tempCmsCustomPage.blone_title ? null : tempCmsCustomPage.blone_title,
      blone_short_quotes: !tempCmsCustomPage.blone_short_quotes
        ? null
        : tempCmsCustomPage.blone_short_quotes,
      blone_description: !tempCmsCustomPage.blone_description
        ? null
        : tempCmsCustomPage.blone_description,
      blone_feature_list: !tempCmsCustomPage.blone_feature_list
        ? null
        : tempCmsCustomPage.blone_feature_list,
      blone_file_rec: !tempCmsCustomPage.blone_file_rec
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.blone_file_rec),
      blone_file_sqa_up: !tempCmsCustomPage.blone_file_sqa_up
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.blone_file_sqa_up),
      blone_file_sqa_dn: !tempCmsCustomPage.blone_file_sqa_dn
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.blone_file_sqa_dn),
      bltwo_strip_file: !tempCmsCustomPage.bltwo_strip_file
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.bltwo_strip_file),
      blthree_caption_text: !tempCmsCustomPage.blthree_caption_text
        ? null
        : tempCmsCustomPage.blthree_caption_text,
      blthree_title: !tempCmsCustomPage.blthree_title ? null : tempCmsCustomPage.blthree_title,
      blthree_description: !tempCmsCustomPage.blthree_description
        ? null
        : tempCmsCustomPage.blthree_description,
      blthree_feature_list: !tempCmsCustomPage.blthree_feature_list
        ? null
        : tempCmsCustomPage.blthree_feature_list,
      blfour_caption_text: !tempCmsCustomPage.blfour_caption_text
        ? null
        : tempCmsCustomPage.blfour_caption_text,
      blfour_title: !tempCmsCustomPage.blfour_title ? null : tempCmsCustomPage.blfour_title,
      blfour_description: !tempCmsCustomPage.blfour_description
        ? null
        : tempCmsCustomPage.blfour_description,
      blfour_feature_list: !tempCmsCustomPage.blfour_feature_list
        ? null
        : tempCmsCustomPage.blfour_feature_list,
      blfour_file: !tempCmsCustomPage.blfour_file
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempCmsCustomPage.blfour_file),
      blfive_title: !tempCmsCustomPage.blfive_title ? null : tempCmsCustomPage.blfive_title,
      blfive_description: !tempCmsCustomPage.blfive_description
        ? null
        : tempCmsCustomPage.blfive_description,
      blfive_feature_list: !tempCmsCustomPage.blfive_feature_list
        ? null
        : tempCmsCustomPage.blfive_feature_list,

      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.cmsCustomPage.update(requestDetails, {
      where: { id: tempCmsCustomPage.custom_page_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !tempCmsCustomPage.file_path
        ? false
        : tempCmsCustomPage.file_path.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempCmsCustomPage.file_path, requestDetails.file_path);
      const checkRecTemp = !tempCmsCustomPage.blone_file_rec
        ? false
        : tempCmsCustomPage.blone_file_rec.includes("/temp");
      if (checkRecTemp)
        await customFileHelper.copyFile(
          tempCmsCustomPage.blone_file_rec,
          requestDetails.blone_file_rec,
        );
      const checkSqaUpTemp = !tempCmsCustomPage.blone_file_sqa_up
        ? false
        : tempCmsCustomPage.blone_file_sqa_up.includes("/temp");
      if (checkSqaUpTemp)
        await customFileHelper.copyFile(
          tempCmsCustomPage.blone_file_sqa_up,
          requestDetails.blone_file_sqa_up,
        );
      const checkSqaDnTemp = !tempCmsCustomPage.blone_file_sqa_dn
        ? false
        : tempCmsCustomPage.blone_file_sqa_dn.includes("/temp");
      if (checkSqaDnTemp)
        await customFileHelper.copyFile(
          tempCmsCustomPage.blone_file_sqa_dn,
          requestDetails.blone_file_sqa_dn,
        );
      const checkStripTemp = !tempCmsCustomPage.bltwo_strip_file
        ? false
        : tempCmsCustomPage.bltwo_strip_file.includes("/temp");
      if (checkStripTemp)
        await customFileHelper.copyFile(
          tempCmsCustomPage.bltwo_strip_file,
          requestDetails.bltwo_strip_file,
        );
      const checkFourTemp = !tempCmsCustomPage.blfour_file
        ? false
        : tempCmsCustomPage.blfour_file.includes("/temp");
      if (checkFourTemp)
        await customFileHelper.copyFile(tempCmsCustomPage.blfour_file, requestDetails.blfour_file);
    }
  } else if (action == "delete") {
    const desRes = await model.cmsCustomPage.destroy({
      where: { id: tempCmsCustomPage.custom_page_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
