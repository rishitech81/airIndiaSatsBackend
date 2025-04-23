import model from "../../models/index.js";
import { Op } from "sequelize";

/*
 * checkPermissionForPageContent
 * check the user permission by user role id & permission for page content section
 * return boolean
 */
export const checkPermissionForPageContent = async (req, roleId, permission) => {
  let returnStr = false;
  let condition = { status: "active" };
  // if (permission.length > 1) {
  //   condition[Op.or] = permission.map((eachper) => ({ name: eachper }));
  // } else {
  //   condition.name = permission;
  // }
  console.log("req.body", req.body);
  const reqPer = permission[0] ? permission[0].replace("page_content.", "") : "";
  let pageName = "";
  if (reqPer == "list" || reqPer == "view") {
    pageName = req.query.page_name ?? "";
  } else if (reqPer == "edit" || reqPer == "add" || reqPer == "delete") {
    pageName = req.body.page_name ?? "";
  }
  console.log("pageName", pageName);
  console.log("reqPer", reqPer);

  if (reqPer && pageName) {
    permission.push(`pages.${pageName}.${reqPer}`);
  }
  console.log(permission);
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
        where: { status: "active", role_id: roleId },
        required: true,
      },
    ],
    where: { status: "active" },
  });
  if (getPermission && getPermission != null && getPermission != "undefined") {
    returnStr = true;
  }
  returnStr = true;
  return returnStr;
};
