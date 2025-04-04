import { userRoleService, notificationService, userPermissionService } from "../index.js";

/*
 * generateNotificationForContentApproval
 * generate the user notification for content approval
 *
 */
export const generateNotificationForContentApproval = async (
  params,
  currentUserId,
  permission = [],
) => {
  if (!params) {
    return false;
  } else {
    if (params.notification_type == "content_approval") {
      let getSuperAdminUserId = [];
      if (!currentUserId) {
        getSuperAdminUserId = await userRoleService.getUserByRoleName(
          ["superadmin", "administrator"],
          "ids",
          "active",
        );
        const getApproverUserId = await userRoleService.getUserByRoleName(
          ["approver"],
          "ids",
          "active",
        );
        const approverRoleId = await userRoleService.getRoleIdByRoleName("approver", "active");
        if (getApproverUserId.length > 0) {
          for (const userId of getApproverUserId) {
            const check = await userPermissionService.checkUserPermission(
              approverRoleId,
              userId,
              permission,
            );
            if (check) {
              getSuperAdminUserId.push(userId);
            }
          }
        }
      } else {
        if (currentUserId) {
          if (Array.isArray(currentUserId)) {
            getSuperAdminUserId = currentUserId ?? [];
          } else {
            getSuperAdminUserId.push(currentUserId);
          }
        }
      }
      if (getSuperAdminUserId.length > 0) {
        for (const userId of getSuperAdminUserId) {
          const paramData = params;
          paramData.user_id = userId;
          paramData.type = params.type ?? null;
          paramData.title = params.title;
          paramData.is_read = "n";
          paramData.content = {
            item_id: params.item_id,
            item_description: params.item_description,
            item: params.item,
          };
          await notificationService.addNotification(paramData);
        }
      }
    }
    return true;
  }
};
