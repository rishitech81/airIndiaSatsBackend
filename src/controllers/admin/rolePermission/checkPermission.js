import model from "../../../models/index.js";
import { userRoleService } from "../../../services/index.js";
import { Sequelize, Op, col } from "sequelize";
import { generalHelper } from "../../../helpers/index.js";

/**
 * checkPermission
 * @param req
 * @param res
 */
export const checkPermission = async (req, res, next) => {
  try {
    const reqBody = req.body;
    const actionList = {
      add: "Add",
      edit: "Edit",
      view: "View",
      list: "List",
      delete: "Delete",
      status_change: "Update Status",
    };
    const roleId = req.userDetails.user_role_id ? req.userDetails.user_role_id : "";
    const loginUserId = req.userDetails.userId;
    if (!loginUserId) {
      throw StatusError.badRequest(res.__("Invalid user"));
    }
    if (!roleId) {
      throw StatusError.badRequest(res.__("Invalid role"));
    }
    const getRole = await userRoleService.getRoleNameByRoleId(roleId, "active");
    if (!getRole) throw StatusError.badRequest(res.__("Invalid role"));
    const section = reqBody.sec ? reqBody.sec : "";
    const subSection = reqBody.sub_sec ? reqBody.sub_sec : "";
    const action = reqBody.action ? reqBody.action : "";
    const getUserRole = await model.userRole.findOne({
      attributes: ["id"],
      where: { role_id: roleId, user_id: loginUserId, status: "active" },
    });
    if (!getUserRole)
      throw StatusError.badRequest(res.__("Please provide a valid role for the user"));
    const userRoleId = getUserRole && getUserRole.id ? getUserRole.id : "";
    let resultData = [];

    let conditions = { status: "active" };
    if (section) {
      conditions.group_name = section;
    }
    if (subSection) {
      conditions.sub_group_name = subSection;
    }
    if (action) {
      conditions.action = action;
    }
    let getPermission = [];
    if (getPermission && getPermission.length == 0) {
      getPermission = await model.permission.findAll({
        attributes: ["group_name", "sub_group_name", "action"],
        raw: true,
        include: [
          {
            model: model.rolePermission,
            attributes: [],
            where: { user_role_id: userRoleId, status: "active" },
            required: true,
          },
        ],
        where: conditions,
        //order: [["permission.id"]],
        //logging: console.log,
      });
    }
    resultData = getPermission;

    res.ok({
      results: resultData,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
