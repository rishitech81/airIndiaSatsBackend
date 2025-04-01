import model from "../../models/index.js";
import { Op, col, fn, Sequelize } from "sequelize";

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
  ];

  const tempTeam = await model.tempTeam.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  resultData.changes_data = tempTeam ?? {};
  const teamId = tempTeam.team_id ?? null;
  const condition = { id: teamId };
  if (status == "pending") {
    const previousData = await model.team.findOne({
      attributes: [
        [Sequelize.literal(tempId), "temp_id"],
        ["id", "team_id"],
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
      ],
      where: condition,
    });
    resultData.previous_data = previousData ?? {};
  } else {
    let previousData = await model.tempTeam.findOne({
      attributes: attributes,
      where: { id: { [Op.ne]: tempId } },
      order: [["id", "desc"]],
    });
    // if (!previousData) {
    //   previousData = await model.team.findOne({
    //     attributes: [
    //        [Sequelize.literal(tempId), "temp_id"],
    //        ["id", "team_id"],
    //       "uuid",
    //       "member_name",
    //       "designation",
    //       "description",
    //       "slug_name",
    //       "list_order",
    //       "facebook_link",
    //       "linkedin_link",
    //       "twitter_link",
    //       [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    //       "status",
    //       "created_at",
    //     ],
    //     where: condition,
    //   });
    // }
    resultData.previous_data = previousData ?? {};
  }
  return resultData;
};
