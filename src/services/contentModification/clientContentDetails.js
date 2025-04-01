import model from "../../models/index.js";
import { Op, col, fn, Sequelize } from "sequelize";

export const clientContentDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "client_id",
    "uuid",
    "client_name",
    "company_name",
    "designation",
    "description",
    "client_feedback",
    "slug_name",
    [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    "status",
    "list_order",
    "created_at",
  ];

  const tempClient = await model.tempClient.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  resultData.changes_data = tempClient ?? {};
  const clientId = tempClient.client_id ?? null;
  const condition = { id: clientId };
  if (status == "pending") {
    const previousData = await model.client.findOne({
      attributes: [
        [Sequelize.literal(tempId), "temp_id"],
        ["id", "client_id"],
        "uuid",
        "client_name",
        "company_name",
        "designation",
        "description",
        "client_feedback",
        "slug_name",
        [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
        "status",
        "list_order",
        "created_at",
      ],
      where: condition,
    });
    resultData.previous_data = previousData ?? {};
  } else {
    let previousData = await model.tempClient.findOne({
      attributes: attributes,
      where: { id: { [Op.ne]: tempId } },
      order: [["id", "desc"]],
    });
    // if (!previousData) {
    //   previousData = await model.client.findOne({
    //     attributes: [
    //       [Sequelize.literal(tempId), "temp_id"],
    //       ["id", "client_id"],
    //       "uuid",
    //       "client_name",
    //       "company_name",
    //       "designation",
    //       "description",
    //       "client_feedback",
    //       "slug_name",
    //       [fn("REPLACE", col("file_path"), `public/uploads/`, `public/`), "file_path"],
    //       "status",
    //       "list_order",
    //       "created_at",
    //     ],
    //     where: condition,
    //   });
    // }
    resultData.previous_data = previousData ?? {};
  }
  return resultData;
};
