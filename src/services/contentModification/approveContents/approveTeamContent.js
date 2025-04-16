import model from "../../../models/index.js";
import { customDateTimeHelper, generalHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveTeamContent = async (action, tempTeam, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.team.max("list_order");
    const whl = true;
    let slugName = "";
    let rslug = tempTeam.member_name;
    let regenarate = false;
    while (whl) {
      const generatedSlug = await generalHelper.generateSlugName(rslug, regenarate);
      // check for slug name existance in tag category table
      const isExists = await model.team.findOne({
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
    let inputDetails = {
      uuid: tempTeam.uuid ?? uuidv4(),
      member_name: !tempTeam.member_name ? null : tempTeam.member_name,
      designation: !tempTeam.designation ? null : tempTeam.designation,
      description: !tempTeam.description ? null : tempTeam.description,
      facebook_link: !tempTeam.facebook_link ? null : tempTeam.facebook_link,
      linkedin_link: !tempTeam.linkedin_link ? null : tempTeam.linkedin_link,
      twitter_link: !tempTeam.twitter_link ? null : tempTeam.twitter_link,
      file_path: !tempTeam.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempTeam.file_path),
      list_order: listOrder,
      slug_name: slugName,
      status: !tempTeam.status ? null : tempTeam.status,
      created_at: tempTeam.created_at,
      created_by: tempTeam.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.team.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempTeam.update(
        {
          team_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempTeam.id },
        },
      );
      retStr = true;
      const checkTemp = !tempTeam.file_path ? false : tempTeam.file_path.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(tempTeam.file_path, inputDetails.file_path);
    }
  } else if (action == "edit") {
    let requestDetails = {
      member_name: !tempTeam.member_name ? null : tempTeam.member_name,
      designation: !tempTeam.designation ? null : tempTeam.designation,
      description: !tempTeam.description ? null : tempTeam.description,
      facebook_link: !tempTeam.facebook_link ? null : tempTeam.facebook_link,
      linkedin_link: !tempTeam.linkedin_link ? null : tempTeam.linkedin_link,
      twitter_link: !tempTeam.twitter_link ? null : tempTeam.twitter_link,
      file_path: !tempTeam.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempTeam.file_path),
      slug_name: !tempTeam.slug_name ? null : tempTeam.slug_name,
      status: !tempTeam.status ? null : tempTeam.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.team.update(requestDetails, {
      where: { id: tempTeam.team_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !tempTeam.file_path ? false : tempTeam.file_path.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(tempTeam.file_path, requestDetails.file_path);
    }
  } else if (action == "delete") {
    const desRes = await model.team.destroy({
      where: { id: tempTeam.team_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
