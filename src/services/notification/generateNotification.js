import { userRoleService, notificationService, userPermissionService } from "../index.js";

/*
 * generateNotification
 * generate the user notification
 *
 */
export const generateNotification = async (params) => {
  if (!params) {
    return false;
  } else {
    if (params.notification_type == "inquiry") {
      let getSuperAdminUserId = await userRoleService.getUserByRoleName(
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
          const check = await userPermissionService.checkUserPermission(approverRoleId, userId, [
            "enquiry.list",
            "enquiry.view",
            "enquiry.edit",
            "enquiry.delete",
            "enquiry.status_change",
          ]);
          if (check) {
            getSuperAdminUserId.push(userId);
          }
        }
      }
      const getPublisherUserId = await userRoleService.getUserByRoleName(
        ["publisher"],
        "ids",
        "active",
      );
      const publisherRoleId = await userRoleService.getRoleIdByRoleName("publisher", "active");
      if (getPublisherUserId.length > 0) {
        for (const userId of getPublisherUserId) {
          const check = await userPermissionService.checkUserPermission(publisherRoleId, userId, [
            "enquiry.list",
            "enquiry.view",
            "enquiry.edit",
            "enquiry.delete",
          ]);
          if (check) {
            getSuperAdminUserId.push(userId);
          }
        }
      }
      if (getSuperAdminUserId.length > 0) {
        for (const userId of getSuperAdminUserId) {
          const paramData = params;
          paramData.user_id = userId;
          paramData.type = "message";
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
    } else if (params.notification_type == "job_application") {
      let getSuperAdminUserId = await userRoleService.getUserByRoleName(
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
          const check = await userPermissionService.checkUserPermission(approverRoleId, userId, [
            "career.list",
            "career.view",
          ]);
          if (check) {
            getSuperAdminUserId.push(userId);
          }
        }
      }
      if (getSuperAdminUserId.length > 0) {
        for (const userId of getSuperAdminUserId) {
          const paramData = params;
          paramData.user_id = userId;
          paramData.type = "alert";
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
