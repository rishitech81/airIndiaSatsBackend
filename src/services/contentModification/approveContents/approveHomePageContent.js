import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";

export const approveHomePageContent = async (
  action,
  tempSiteSetting,
  loginUserId,
  pageName = "",
  pageKey = "",
) => {
  let retStr = false;
  if (action == "add") {
    retStr = await addContent(tempSiteSetting, loginUserId, pageName, pageKey);
  } else if (action == "edit") {
    retStr = await editContent(tempSiteSetting, loginUserId, pageName, pageKey);
  } else if (action == "delete") {
    const desRes = await model.siteSetting.destroy({
      where: { id: tempSiteSetting.setting_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
const addContent = async (tempSiteSetting, loginUserId, pageName, pageKey) => {
  const retStr = false;
  pageName = pageName ? pageName : tempSiteSetting.setting_name;
  pageKey = pageKey ? pageKey : tempSiteSetting.key_name;

  if (pageKey == "home.page.transport_solutions" || pageKey == "home.page.sat_offer") {
    const oldData = tempSiteSetting.setting_value ? JSON.parse(tempSiteSetting.setting_value) : [];
    let oldImag = "";
    if (oldData && oldData.file_path) {
      oldImag = oldData.file_path ?? "";
      oldData.file_path = !oldData.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
    }

    let inputDetails = {
      setting_name: tempSiteSetting.setting_name,
      key_name: tempSiteSetting.key_name,
      setting_value: oldData ? JSON.stringify(oldData) : null,
      status: !tempSiteSetting.status ? null : tempSiteSetting.status,
      created_at: tempSiteSetting.created_at,
      created_by: tempSiteSetting.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.siteSetting.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSiteSetting.update(
        {
          setting_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSiteSetting.id },
        },
      );
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
    }
  } else if (pageKey == "home.aboutAirIndiaSatsGallery") {
    const oldData = tempSiteSetting.setting_value ? JSON.parse(tempSiteSetting.setting_value) : [];
    let fileMoves = [];
    let files = [];
    if (oldData && oldData.images && oldData.images.length > 0) {
      for (const eachFile of oldData.images) {
        let fileDetails = eachFile;
        fileDetails.file_path = !fileDetails.file_path
          ? null
          : await customFileHelper.getOriginalPathFromTemp(fileDetails.file_path);
        fileMoves.push({
          source_file: eachFile.file_path,
          destination_file: fileDetails.file_path,
        });
        files.push(fileDetails);
      }
    }
    oldData.images = files;
    let requestDetails = {
      setting_name: tempSiteSetting.setting_name,
      key_name: tempSiteSetting.key_name,
      setting_value: oldData ? JSON.stringify(oldData) : null,
      status: !tempSiteSetting.status ? null : tempSiteSetting.status,
      created_at: tempSiteSetting.created_at,
      created_by: tempSiteSetting.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.siteSetting.update(requestDetails, {
      where: { id: tempSiteSetting.setting_id },
    });
    if (upRes > 0) {
      retStr = true;
      if (fileMoves && fileMoves.length > 0) {
        for (const eachFile of fileMoves) {
          const checkTemp = !eachFile.source_file ? false : eachFile.source_file.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(eachFile.source_file, eachFile.destination_file);
        }
      }
    }
  } else if (pageKey == "home.page.landing_info") {
    const oldData = tempSiteSetting.setting_value ? JSON.parse(tempSiteSetting.setting_value) : [];
    let fileMoves = [];
    let files = [];
    if (oldData && oldData.length > 0) {
      for (const eachFile of oldData) {
        let fileDetails = eachFile;
        fileDetails.file_path = !fileDetails.file_path
          ? null
          : await customFileHelper.getOriginalPathFromTemp(fileDetails.file_path);
        fileMoves.push({
          source_file: eachFile.file_path,
          destination_file: fileDetails.file_path,
        });
        files.push(fileDetails);
      }
    }
    oldData = files;
    let requestDetails = {
      setting_name: tempSiteSetting.setting_name,
      key_name: tempSiteSetting.key_name,
      setting_value: oldData ? JSON.stringify(oldData) : null,
      status: !tempSiteSetting.status ? null : tempSiteSetting.status,
      created_at: tempSiteSetting.created_at,
      created_by: tempSiteSetting.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.siteSetting.update(requestDetails, {
      where: { id: tempSiteSetting.setting_id },
    });
    if (upRes > 0) {
      retStr = true;
      if (fileMoves && fileMoves.length > 0) {
        for (const eachFile of fileMoves) {
          const checkTemp = !eachFile.source_file ? false : eachFile.source_file.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(eachFile.source_file, eachFile.destination_file);
        }
      }
    }
  } else if (pageKey == "home.page.career") {
    const oldData = tempSiteSetting.setting_value ? JSON.parse(tempSiteSetting.setting_value) : [];
    let oldImag = "";
    if (oldData && oldData.file_path) {
      oldImag = oldData.file_path ?? "";
      oldData.file_path = !oldData.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
    }
    let fileMoves = [];
    let files = [];
    if (oldData && oldData.certifcates && oldData.certifcates.length > 0) {
      for (const eachFile of oldData.certifcates) {
        let fileDetails = eachFile;
        fileDetails.file_path = !fileDetails.file_path
          ? null
          : await customFileHelper.getOriginalPathFromTemp(fileDetails.file_path);
        fileMoves.push({
          source_file: eachFile.file_path,
          destination_file: fileDetails.file_path,
        });
        files.push(fileDetails);
      }
    }
    oldData.certifcates = files;

    let inputDetails = {
      setting_name: tempSiteSetting.setting_name,
      key_name: tempSiteSetting.key_name,
      setting_value: oldData ? JSON.stringify(oldData) : null,
      status: !tempSiteSetting.status ? null : tempSiteSetting.status,
      created_at: tempSiteSetting.created_at,
      created_by: tempSiteSetting.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.siteSetting.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSiteSetting.update(
        {
          setting_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSiteSetting.id },
        },
      );
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
      if (fileMoves && fileMoves.length > 0) {
        for (const eachFile of fileMoves) {
          const checkTemp = !eachFile.source_file ? false : eachFile.source_file.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(eachFile.source_file, eachFile.destination_file);
        }
      }
    }
  } else if (pageKey == "home.page.awards_certificates") {
    const settingValueRaw = tempSiteSetting.setting_value
      ? JSON.parse(tempSiteSetting.setting_value)
      : null;
    if (settingValueRaw) {
      const awardObj = settingValueRaw.awards;
      delete settingValueRaw.awards;
      const certificate = settingValueRaw ? JSON.stringify(settingValueRaw) : JSON.stringify([]);
      let inputDetails = {
        setting_name: tempSiteSetting.setting_name,
        key_name: tempSiteSetting.key_name,
        setting_value: certificate,
        status: !tempSiteSetting.status ? null : tempSiteSetting.status,
        created_at: tempSiteSetting.created_at,
        created_by: tempSiteSetting.created_by,
        updated_at: await customDateTimeHelper.getCurrentDateTime(),
        updated_by: loginUserId,
      };
      const insRes = await model.siteSetting.create(inputDetails);
      if (insRes && insRes.id) {
        await model.tempSiteSetting.update(
          {
            setting_id: insRes.id,
            updated_at: await customDateTimeHelper.getCurrentDateTime(),
            updated_by: loginUserId,
          },
          {
            where: { id: tempSiteSetting.id },
          },
        );
        let conditionA = {
          key_name: "home.award",
        };
        let reqDetailsA = {
          setting_value: awardObj.list ? JSON.stringify(awardObj.list) : JSON.stringify([]),
        };
        if (awardObj.id) conditionA.id = awardObj.id;
        const isExists = await model.siteSetting.findOne({
          where: {
            key_name: "home.award",
          },
        });
        if (isExists) {
          reqDetailsA.updated_at = await customDateTimeHelper.getCurrentDateTime();
          reqDetailsA.updated_by = loginUserId;
          const [resInfoA] = await model.siteSetting.update(reqDetailsA, {
            where: conditionA,
          });
        } else {
          reqDetailsA.setting_name = "Home Awards";
          reqDetailsA.key_name = "home.award";
          reqDetailsA.created_at = await customDateTimeHelper.getCurrentDateTime();
          reqDetailsA.created_by = loginUserId;
          await model.siteSetting.create(reqDetailsA);
        }
        retStr = true;
      }
    }
  } else {
    let inputDetails = {
      setting_name: tempSiteSetting.setting_name,
      key_name: tempSiteSetting.key_name,
      setting_value: tempSiteSetting.setting_value,
      status: !tempSiteSetting.status ? null : tempSiteSetting.status,
      created_at: tempSiteSetting.created_at,
      created_by: tempSiteSetting.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.siteSetting.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSiteSetting.update(
        {
          setting_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSiteSetting.id },
        },
      );
      retStr = true;
    }
  }
  return retStr;
};
const editContent = async (tempSiteSetting, loginUserId, pageName, pageKey) => {
  const retStr = false;
  pageName = pageName ? pageName : tempSiteSetting.page_name;
  pageKey = pageKey ? pageKey : tempSiteSetting.key_name;

  if (pageKey == "home.page.transport_solutions" || pageKey == "home.page.sat_offer") {
    const oldData = tempSiteSetting.setting_value ? JSON.parse(tempSiteSetting.setting_value) : [];
    let oldImag = "";
    if (oldData && oldData.file_path) {
      oldImag = oldData.file_path ?? "";
      oldData.file_path = !oldData.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
    }
    let requestDetails = {
      setting_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.siteSetting.update(requestDetails, {
      where: { id: tempSiteSetting.setting_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
    }
  } else if (pageKey == "home.aboutAirIndiaSatsGallery") {
    const oldData = tempSiteSetting.setting_value ? JSON.parse(tempSiteSetting.setting_value) : [];
    let fileMoves = [];
    let files = [];
    if (oldData && oldData.images && oldData.images.length > 0) {
      for (const eachFile of oldData.images) {
        let fileDetails = eachFile;
        fileDetails.file_path = !fileDetails.file_path
          ? null
          : await customFileHelper.getOriginalPathFromTemp(fileDetails.file_path);
        fileMoves.push({
          source_file: eachFile.file_path,
          destination_file: fileDetails.file_path,
        });
        files.push(fileDetails);
      }
    }
    oldData.images = files;
    let requestDetails = {
      setting_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.siteSetting.update(requestDetails, {
      where: { id: tempSiteSetting.setting_id },
    });
    if (upRes > 0) {
      retStr = true;
      if (fileMoves && fileMoves.length > 0) {
        for (const eachFile of fileMoves) {
          const checkTemp = !eachFile.source_file ? false : eachFile.source_file.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(eachFile.source_file, eachFile.destination_file);
        }
      }
    }
  } else if (pageKey == "home.page.landing_info") {
    const oldData = tempSiteSetting.setting_value ? JSON.parse(tempSiteSetting.setting_value) : [];
    let fileMoves = [];
    let files = [];
    if (oldData && oldData.length > 0) {
      for (const eachFile of oldData) {
        let fileDetails = eachFile;
        fileDetails.file_path = !fileDetails.file_path
          ? null
          : await customFileHelper.getOriginalPathFromTemp(fileDetails.file_path);
        fileMoves.push({
          source_file: eachFile.file_path,
          destination_file: fileDetails.file_path,
        });
        files.push(fileDetails);
      }
    }
    oldData = files;
    let requestDetails = {
      setting_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.siteSetting.update(requestDetails, {
      where: { id: tempSiteSetting.setting_id },
    });
    if (upRes > 0) {
      retStr = true;
      if (fileMoves && fileMoves.length > 0) {
        for (const eachFile of fileMoves) {
          const checkTemp = !eachFile.source_file ? false : eachFile.source_file.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(eachFile.source_file, eachFile.destination_file);
        }
      }
    }
  } else if (pageKey == "home.page.career") {
    const oldData = tempSiteSetting.setting_value ? JSON.parse(tempSiteSetting.setting_value) : [];
    let oldImag = "";
    if (oldData && oldData.file_path) {
      oldImag = oldData.file_path ?? "";
      oldData.file_path = !oldData.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
    }
    let fileMoves = [];
    let files = [];
    if (oldData && oldData.certifcates && oldData.certifcates.length > 0) {
      for (const eachFile of oldData.certifcates) {
        let fileDetails = eachFile;
        fileDetails.file_path = !fileDetails.file_path
          ? null
          : await customFileHelper.getOriginalPathFromTemp(fileDetails.file_path);
        fileMoves.push({
          source_file: eachFile.file_path,
          destination_file: fileDetails.file_path,
        });
        files.push(fileDetails);
      }
    }
    oldData.certifcates = files;
    let requestDetails = {
      setting_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.siteSetting.update(requestDetails, {
      where: { id: tempSiteSetting.setting_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
      if (fileMoves && fileMoves.length > 0) {
        for (const eachFile of fileMoves) {
          const checkTemp = !eachFile.source_file ? false : eachFile.source_file.includes("/temp");
          if (checkTemp)
            await customFileHelper.copyFile(eachFile.source_file, eachFile.destination_file);
        }
      }
    }
  } else if (pageKey == "home.page.awards_certificates") {
    const settingValueRaw = tempSiteSetting.setting_value
      ? JSON.parse(tempSiteSetting.setting_value)
      : null;
    if (settingValueRaw) {
      const awardObj = settingValueRaw.awards;
      delete settingValueRaw.awards;
      const certificate = settingValueRaw ? JSON.stringify(settingValueRaw) : JSON.stringify([]);
      let requestDetails = {
        setting_value: certificate,
        updated_at: await customDateTimeHelper.getCurrentDateTime(),
        updated_by: loginUserId,
      };
      const [upRes] = await model.siteSetting.update(requestDetails, {
        where: { id: tempSiteSetting.setting_id },
      });
      if (upRes > 0) {
        let conditionA = {
          key_name: "home.award",
        };
        let reqDetailsA = {
          setting_value: awardObj.list ? JSON.stringify(awardObj.list) : JSON.stringify([]),
        };
        if (awardObj.id) conditionA.id = awardObj.id;
        const isExists = await model.siteSetting.findOne({
          where: {
            key_name: "home.award",
          },
        });
        if (isExists) {
          reqDetailsA.updated_at = await customDateTimeHelper.getCurrentDateTime();
          reqDetailsA.updated_by = loginUserId;
          await model.siteSetting.update(reqDetailsA, {
            where: conditionA,
          });
        } else {
          reqDetailsA.setting_name = "Home Awards";
          reqDetailsA.key_name = "home.award";
          reqDetailsA.created_at = await customDateTimeHelper.getCurrentDateTime();
          reqDetailsA.created_by = loginUserId;
          await model.siteSetting.create(reqDetailsA);
        }
        retStr = true;
      }
    }
  } else {
    let requestDetails = {
      setting_value: tempSiteSetting.setting_value,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.siteSetting.update(requestDetails, {
      where: { id: tempSiteSetting.setting_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
