import model from "../../models/index.js";
import { Op } from "sequelize";

/*
 * checkUserPermission
 * check the user permission by user role id & permission
 * return boolean
 */
export const checkUserPermission = async (roleId, userId, permission) => {
  let returnStr = false;
  let condition = { status: "active" };
  if (permission.length > 1) {
    condition[Op.or] = permission.map((eachper) => ({ name: eachper }));
  } else {
    condition.name = permission;
  }
  const getPermission = await model.rolePermission.findOne({
    attributes: ["id"],
    raw: true,
    include: [
      {
        model: model.permission,
        attributes: [],
        where: condition,
        required: true,
      },
      {
        model: model.userRole,
        attributes: [],
        where: { status: "active", role_id: roleId, user_id: userId },
        required: true,
      },
    ],
    where: { status: "active" },
    //logging: console.log,
  });
  if (getPermission && getPermission != null && getPermission != "undefined") {
    returnStr = true;
  }

  return returnStr;
};
