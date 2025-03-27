import model from "../../models/index.js";
import { customDateTimeHelper } from "../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const addNotification = async (paramsData) => {
  const logData = {
    uuid: uuidv4(),
    user_id: paramsData.user_id ? paramsData.user_id : null,
    type: paramsData.type ? paramsData.type : "alert",
    title: paramsData.title ? paramsData.title : "",
    is_read: paramsData.is_read ? paramsData.is_read : "n",
    content: paramsData.content ? JSON.stringify(paramsData.content) : JSON.stringify({}),
    created_by: paramsData.created_by ? paramsData.created_by : null,
    created_at: await customDateTimeHelper.getCurrentDateTime(),
  };
  const retRes = await model.notification.create(logData);
  return retRes;
};
