import { StatusError } from "../config/index.js";
import { userRoleService, userPermissionService } from "../services/index.js";

/**
 * This function is used for validating access control for admin end user
 * @param req
 * @param res
 * @param next
 */

export const userAdminAccessControl = (permission = []) => {
  return async (req, res, next) => {
    try {
      const userId = req.userDetails.userId ? req.userDetails.userId : "";
      if (!userId) throw StatusError.unauthorized("");

      const userRoleId = req.userDetails.user_role_id ? req.userDetails.user_role_id : "";
      if (!userRoleId) throw StatusError.unauthorized("");

      const userType = req.userDetails.user_type ? req.userDetails.user_type : "";
      if (!userType) throw StatusError.unauthorized("");
      const checkUserRole = await userRoleService.getRoleIdByRoleName(userType, "active");
      if (!checkUserRole) throw StatusError.unauthorized("");
      if (permission && permission.length > 0) {
        const checkRole = await userRoleService.checkUserRoleByIds(userId, userRoleId);
        if (!checkRole) throw StatusError.unauthorized("");
        if (userType != "superadmin") {
          let checkPermission = false;
          if (
            permission.includes("page_content.edit") ||
            permission.includes("page_content.add") ||
            permission.includes("page_content.view") ||
            permission.includes("page_content.list") ||
            permission.includes("page_content.delete")
          ) {
            console.log("req.body1", req.body);
            checkPermission = await userPermissionService.checkPermissionForPageContent(
              req,
              userRoleId,
              permission,
            );
          } else {
            checkPermission = await userPermissionService.checkPermission(userRoleId, permission);
          }

          if (!checkPermission) throw StatusError.unauthorized("");
        }
        next();
      } else {
        throw StatusError.unauthorized("");
      }
    } catch (error) {
      console.log(error);
      next(error);
    }
  };
};
