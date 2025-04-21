import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";

export const approveSiteSettingInfo = async (action, tempSiteSettingInfo, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    retStr = false;
  } else if (action == "edit") {
    const requestData = tempSiteSettingInfo.setting_value
      ? JSON.parse(tempSiteSettingInfo.setting_value)
      : [];
    let updt = [];
    for (const row of requestData) {
      if (row) {
        let reqDetails = {
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        };
        let oldImag = "";
        let pVa = "";
        if (row.key_name == "site.logo") {
          if (row.setting_value) {
            oldImag = row.setting_value;
          }
          // add details

          pVa = !row.setting_value
            ? null
            : await customFileHelper.getOriginalPathFromTemp(row.setting_value);
        } else {
          pVa = row.setting_value;
        }
        reqDetails.setting_value = pVa;

        if (pVa) {
          //console.log(pVa);

          const [resInfo] = await model.siteSetting.update(reqDetails, {
            where: { key_name: row.key_name },
          });
          if (resInfo > 0 && row.key_name == "site.logo") {
            const checkTemp = !pVa ? false : pVa.includes("/temp");
            if (checkTemp) await customFileHelper.copyFile(oldImag, pVa);
          }
          //
          if (resInfo > 0) {
            updt.push(row.key_name);
          }
          if (resInfo == 0) {
            errRet.push(row.key_name);
          }
        }
      }
    }
    if (updt.length > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    retStr = false;
  }
  return retStr;
};
