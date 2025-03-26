import model from "../../models/index.js";

/*
 * userUnreadNotification
 * get the user unread notification by user id
 * return array or length
 */
export const userUnreadNotification = async (userId, retType = null) => {
  let returnStr;
  if (retType == "count") {
    const result = await model.notification.count({
      where: { is_read: "n", user_id: userId },
    });
    returnStr = result ?? 0;
  } else {
    const result = await model.notification.findAll({
      where: { is_read: "n", user_id: userId },
    });
    returnStr = result ?? [];
  }
  return returnStr;
};
