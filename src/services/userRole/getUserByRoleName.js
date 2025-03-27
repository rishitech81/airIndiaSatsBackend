import model from "../../models/index.js";
import { Op } from "sequelize";

/*
 * getUserByRoleName
 * get the user id by user role, role name in array
 * return array
 */
export const getUserByRoleName = async (roles, returnType, status = null) => {
  let returnArr;
  const results = await model.userRole.findAll({
    include: [
      {
        model: model.user,
        attributes: ["id"],
        where: { status: status ?? "active" },
        required: true,
      },
      {
        model: model.role,
        attributes: ["id", "role_name"],
        where: { status: "active", role_name: { [Op.in]: roles } },
        required: true,
      },
    ],
    where: { status: "active" },
  });
  if (results && results != null && results != "undefined" && results.length > 0) {
    if (returnType == "ids") {
      returnArr = results.map((record) => {
        return record.user_id;
      });
    } else {
      returnArr = results;
    }
  }

  return returnArr;
};
