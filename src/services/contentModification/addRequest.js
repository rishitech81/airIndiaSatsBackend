import model from "../../models/index.js";
import { customDateTimeHelper } from "../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const addRequest = async (paramsData) => {
  const data = {
    temp_id: paramsData.temp_id,
    uuid: uuidv4(),
    request_for: paramsData.request_for,
    action_type: paramsData.action_type,
    status: "pending",
    created_at: paramsData.created_at ?? (await customDateTimeHelper.getCurrentDateTime()),
    created_by: paramsData.created_by ?? null,
  };
  const retRes = await model.contentModificationRequest.create(data);
  return retRes;
};
