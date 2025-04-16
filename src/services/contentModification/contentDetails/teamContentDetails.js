import model from "../../../models/index.js";
import { col, fn } from "sequelize";

export const teamContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "team_id",
    "uuid",
    "member_name",
    "designation",
    "description",
    "slug_name",
    "list_order",
    "facebook_link",
    "linkedin_link",
    "twitter_link",
    [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    "status",
    "created_at",
    "earlier_data",
  ];

  const tempTeam = await model.tempTeam.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = tempTeam ?? {};
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = tempTeam ?? {};
    resultData.previous_data = tempTeam.earlier_data ? JSON.parse(tempTeam.earlier_data) : {};
    if (resultData.previous_data) {
      resultData.previous_data.file_path = resultData.previous_data.file_path.replace(
        "public/uploads/",
        "public/",
      );
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.team_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = tempTeam ?? {};
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};
