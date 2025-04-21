import model from "../../../models/index.js";

export const siteSettingInfoDetails = async (tempId, status) => {
  let resultData = {};
  const attributes = [
    ["id", "temp_id"],
    "setting_id",
    "setting_value",
    "status",
    "created_at",
    "earlier_data",
  ];

  const tempSiteSettingInfo = await model.tempSiteSettingInfo.findOne({
    attributes: attributes,
    where: { id: tempId },
  });
  if (status == "add") {
    resultData.changes_data = !tempSiteSettingInfo.setting_value
      ? {}
      : await generateData(JSON.parse(tempSiteSettingInfo.setting_value));
    resultData.changes_data.temp_id = !tempSiteSettingInfo.temp_id
      ? ""
      : tempSiteSettingInfo.temp_id;
    resultData.changes_data.setting_id = !tempSiteSettingInfo.setting_id
      ? ""
      : tempSiteSettingInfo.setting_id;
    resultData.previous_data = {};
  } else if (status == "edit") {
    resultData.changes_data = !tempSiteSettingInfo.setting_value
      ? {}
      : await generateData(JSON.parse(tempSiteSettingInfo.setting_value));
    resultData.changes_data.temp_id = !tempSiteSettingInfo.temp_id
      ? ""
      : tempSiteSettingInfo.temp_id;
    resultData.changes_data.setting_id = !tempSiteSettingInfo.setting_id
      ? ""
      : tempSiteSettingInfo.setting_id;
    resultData.previous_data = tempSiteSettingInfo.earlier_data
      ? await generateData(JSON.parse(tempSiteSettingInfo.earlier_data))
      : {};
    if (resultData.previous_data) {
      resultData.previous_data.temp_id = tempId;
      resultData.previous_data.setting_id = resultData.previous_data.id;
      delete resultData.previous_data.id;
    }
  } else if (status == "delete") {
    resultData.changes_data = {};
    resultData.previous_data = !tempSiteSettingInfo.setting_value
      ? {}
      : await generateData(JSON.parse(tempSiteSettingInfo.setting_value));
    resultData.previous_data.temp_id = !tempSiteSettingInfo.temp_id
      ? ""
      : tempSiteSettingInfo.temp_id;
    resultData.previous_data.setting_id = !tempSiteSettingInfo.setting_id
      ? ""
      : tempSiteSettingInfo.setting_id;
  } else {
    resultData.changes_data = {};
    resultData.previous_data = {};
  }
  if (resultData.changes_data.earlier_data) delete resultData.changes_data.earlier_data;
  if (resultData.previous_data.earlier_data) delete resultData.previous_data.earlier_data;

  return resultData;
};

const generateData = async (getInfo) => {
  let data = {};
  const keyName = "site.";
  if (getInfo && getInfo.length > 0) {
    for (const row of getInfo) {
      let pVa = row.setting_value ? row.setting_value : "";
      if (row.key_name == "site.logo") {
        pVa = pVa.replace(`public/uploads/`, `public/`);
      }
      if (row.key_name == "site.gps_coordinates") {
        pVa = row.setting_value ? JSON.parse(row.setting_value) : "";
      }
      data[row.key_name.replace(keyName, "")] = pVa;
    }
  }
  return data;
};
