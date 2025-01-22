import model from "../../models/index.js";
import { customDateTimeHelper } from "../../helpers/index.js";

export const insertLogDetails = async (paramsData) => {
  const logData = {
    user_id: paramsData.user_id ? paramsData.user_id : null,
    user_session_id: paramsData.user_session_id ? paramsData.user_session_id : null,
    item_id: paramsData.item_id ? paramsData.item_id : "",
    type: paramsData.type ? paramsData.type : "",
    event_type: paramsData.event_type ? paramsData.event_type : "view",
    details: paramsData.log_details,
    created_by: paramsData.user_id ? paramsData.user_id : null,
    created_at: await customDateTimeHelper.getCurrentDateTime(),
  };
  const retRes = await model.usersActivity.create(logData);
  return retRes;
};
