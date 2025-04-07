import model from "../../models/index.js";

export const checkLogout = async (email, apiToken) => {
  const result = await model.user.findOne({
    where: { email: email, api_token: apiToken, status: "active" },
    attributes: ["id"],
  });
  return result;
};
