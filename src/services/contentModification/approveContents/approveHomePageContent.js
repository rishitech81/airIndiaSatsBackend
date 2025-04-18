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
  pageName = pageName ? pageName : tempSiteSetting.page_name;
  pageKey = pageKey ? pageKey : tempSiteSetting.key_name;
  if (pageKey == `${pageName}.middle_content`) {
    let inputDetails = {
      page_name: tempSiteSetting.page_name,
      key_name: tempSiteSetting.key_name,
      page_value: tempSiteSetting.page_value,
      status: !tempSiteSetting.status ? null : tempSitePage.status,
      created_at: tempSiteSetting.created_at,
      created_by: tempSiteSetting.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.sitePage.create(inputDetails);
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
  } else if (pageKey == `${pageName}.bottom_content`) {
    const oldData = tempSiteSetting.page_value ? JSON.parse(tempSiteSetting.page_value) : [];
    let oldImag = "";
    let oldImagC = "";
    let oldImagC1 = "";
    let oldImagC2 = "";
    if (oldData.list_content && oldData.list_content.file_path) {
      oldImag = oldData.list_content.file_path ?? "";
      oldData.list_content.file_path = !oldData.list_content.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.list_content.file_path);
    }
    if (oldData.list_content_1 && oldData.list_content_1.file_path) {
      oldImagC = oldData.list_content_1.file_path ?? "";
      oldData.list_content_1.file_path = !oldData.list_content_1.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.list_content_1.file_path);
    }
    if (oldData.list_content_2 && oldData.list_content_2.file_path) {
      oldImagC1 = oldData.list_content_2.file_path ?? "";
      oldData.list_content_2.file_path = !oldData.list_content_2.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.list_content_2.file_path);
    }
    if (oldData.list_content_3 && oldData.list_content_3.file_path) {
      oldImagC2 = oldData.list_content_3.file_path ?? "";
      oldData.list_content_3.file_path = !oldData.list_content_3.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.list_content_3.file_path);
    }
    let inputDetails = {
      page_name: tempSitePage.page_name,
      key_name: tempSitePage.key_name,
      page_value: oldData ? JSON.stringify(oldData) : null,
      status: !tempSitePage.status ? null : tempSitePage.status,
      created_at: tempSitePage.created_at,
      created_by: tempSitePage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.sitePage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSitePage.update(
        {
          site_page_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSitePage.id },
        },
      );
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.list_content.file_path);
      const checkTempC = !oldImagC ? false : oldImagC.includes("/temp");
      if (checkTempC) await customFileHelper.copyFile(oldImagC, oldData.list_content_1.file_path);
      const checkTempC1 = !oldImagC1 ? false : oldImagC1.includes("/temp");
      if (checkTempC1) await customFileHelper.copyFile(oldImagC1, oldData.list_content_2.file_path);
      const checkTempC2 = !oldImagC2 ? false : oldImagC2.includes("/temp");
      if (checkTempC2) await customFileHelper.copyFile(oldImagC2, oldData.list_content_3.file_path);
    }
  } else if (pageKey == `${pageName}.banner`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let oldImag = "";
    if (oldData && oldData.file_path) {
      oldImag = oldData.file_path ?? "";
      oldData.file_path = !oldData.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
    }
    let inputDetails = {
      page_name: tempSitePage.page_name,
      key_name: tempSitePage.key_name,
      page_value: oldData ? JSON.stringify(oldData) : null,
      status: !tempSitePage.status ? null : tempSitePage.status,
      created_at: tempSitePage.created_at,
      created_by: tempSitePage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.sitePage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSitePage.update(
        {
          site_page_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSitePage.id },
        },
      );
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
    }
  } else if (pageKey == `${pageName}.about_text`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let oldImag = "";
    if (pageName == "service" || pageName == "success_story") {
      if (oldData && oldData.file_path) {
        oldImag = oldData.file_path ?? "";
        oldData.file_path = !oldData.file_path
          ? null
          : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
      }
    }
    let oldImagC = "";
    if (pageName == "more_about_us" || pageName == "awards" || pageName == "news_event") {
      if (oldData && oldData.file_path_1) {
        oldImagC = oldData.file_path_1 ?? "";
        oldData.file_path_1 = !oldData.file_path_1
          ? null
          : await customFileHelper.getOriginalPathFromTemp(oldData.file_path_1);
      }
    }
    let inputDetails = {
      page_name: tempSitePage.page_name,
      key_name: tempSitePage.key_name,
      page_value: oldData ? JSON.stringify(oldData) : null,
      status: !tempSitePage.status ? null : tempSitePage.status,
      created_at: tempSitePage.created_at,
      created_by: tempSitePage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.sitePage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSitePage.update(
        {
          site_page_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSitePage.id },
        },
      );
      retStr = true;
      if (pageName == "service" || pageName == "success_story") {
        const checkTemp = !oldImag ? false : oldImag.includes("/temp");
        if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
      }
      if (pageName == "more_about_us" || pageName == "awards" || pageName == "news_event") {
        const checkTempC = !oldImagC ? false : oldImagC.includes("/temp");
        if (checkTempC) await customFileHelper.copyFile(oldImagC, oldData.file_path_1);
      }
    }
  } else if (pageKey == `${pageName}.contact_info`) {
    let inputDetails = {
      page_name: tempSitePage.page_name,
      key_name: tempSitePage.key_name,
      page_value: tempSitePage.page_value,
      status: !tempSitePage.status ? null : tempSitePage.status,
      created_at: tempSitePage.created_at,
      created_by: tempSitePage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.sitePage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSitePage.update(
        {
          site_page_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSitePage.id },
        },
      );
      retStr = true;
    }
  } else if (pageKey == `${pageName}.partner_text`) {
    let inputDetails = {
      page_name: tempSitePage.page_name,
      key_name: tempSitePage.key_name,
      page_value: tempSitePage.page_value,
      status: !tempSitePage.status ? null : tempSitePage.status,
      created_at: tempSitePage.created_at,
      created_by: tempSitePage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.sitePage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSitePage.update(
        {
          site_page_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSitePage.id },
        },
      );
      retStr = true;
    }
  } else if (pageKey == `about_us.main_content`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let oldImag = "";
    if (oldData && oldData.file_path) {
      oldImag = oldData.file_path ?? "";
      oldData.file_path = !oldData.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
    }
    let oldImagC = "";
    if (oldData && oldData.file_path_1) {
      oldImagC = oldData.file_path_1 ?? "";
      oldData.file_path_1 = !oldData.file_path_1
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path_1);
    }
    let inputDetails = {
      page_name: tempSitePage.page_name,
      key_name: tempSitePage.key_name,
      page_value: oldData ? JSON.stringify(oldData) : null,
      status: !tempSitePage.status ? null : tempSitePage.status,
      created_at: tempSitePage.created_at,
      created_by: tempSitePage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.sitePage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSitePage.update(
        {
          site_page_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSitePage.id },
        },
      );
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
      const checkTempC = !oldImagC ? false : oldImagC.includes("/temp");
      if (checkTempC) await customFileHelper.copyFile(oldImagC, oldData.file_path_1);
    }
  } else if (pageKey == `about_us.career_cta`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let fileMoves = [];
    let files = [];
    if (oldData && oldData.files && oldData.files.length > 0) {
      for (const eachFile of oldData.files) {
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
    oldData.files = files;
    let requestDetails = {
      page_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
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
  } else {
    let inputDetails = {
      page_name: tempSitePage.page_name,
      key_name: tempSitePage.key_name,
      page_value: tempSitePage.page_value,
      status: !tempSitePage.status ? null : tempSitePage.status,
      created_at: tempSitePage.created_at,
      created_by: tempSitePage.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.sitePage.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempSitePage.update(
        {
          site_page_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempSitePage.id },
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
  if (pageKey == `${pageName}.middle_content`) {
    let requestDetails = {
      setting_value: tempSiteSetting.setting_value,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (pageKey == `${pageName}.bottom_content`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let oldImag = "";
    let oldImagC = "";
    let oldImagC1 = "";
    let oldImagC2 = "";
    if (oldData.list_content && oldData.list_content.file_path) {
      oldImag = oldData.list_content.file_path ?? "";
      oldData.list_content.file_path = !oldData.list_content.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.list_content.file_path);
    }
    if (oldData.list_content_1 && oldData.list_content_1.file_path) {
      oldImagC = oldData.list_content_1.file_path ?? "";
      oldData.list_content_1.file_path = !oldData.list_content_1.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.list_content_1.file_path);
    }
    if (oldData.list_content_2 && oldData.list_content_2.file_path) {
      oldImagC1 = oldData.list_content_2.file_path ?? "";
      oldData.list_content_2.file_path = !oldData.list_content_2.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.list_content_2.file_path);
    }
    if (oldData.list_content_3 && oldData.list_content_3.file_path) {
      oldImagC2 = oldData.list_content_3.file_path ?? "";
      oldData.list_content_3.file_path = !oldData.list_content_3.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.list_content_3.file_path);
    }
    let requestDetails = {
      page_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.list_content.file_path);
      const checkTempC = !oldImagC ? false : oldImagC.includes("/temp");
      if (checkTempC) await customFileHelper.copyFile(oldImagC, oldData.list_content_1.file_path);
      const checkTempC1 = !oldImagC1 ? false : oldImagC1.includes("/temp");
      if (checkTempC1) await customFileHelper.copyFile(oldImagC1, oldData.list_content_2.file_path);
      const checkTempC2 = !oldImagC2 ? false : oldImagC2.includes("/temp");
      if (checkTempC2) await customFileHelper.copyFile(oldImagC2, oldData.list_content_3.file_path);
    }
  } else if (pageKey == `${pageName}.banner`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let oldImag = "";
    if (oldData && oldData.file_path) {
      oldImag = oldData.file_path ?? "";
      oldData.file_path = !oldData.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
    }
    let requestDetails = {
      page_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
    }
  } else if (pageKey == `${pageName}.about_text`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let oldImag = "";
    if (pageName == "service" || pageName == "success_story") {
      if (oldData && oldData.file_path) {
        oldImag = oldData.file_path ?? "";
        oldData.file_path = !oldData.file_path
          ? null
          : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
      }
    }
    let oldImagC = "";
    if (pageName == "more_about_us" || pageName == "awards" || pageName == "news_event") {
      if (oldData && oldData.file_path_1) {
        oldImagC = oldData.file_path_1 ?? "";
        oldData.file_path_1 = !oldData.file_path_1
          ? null
          : await customFileHelper.getOriginalPathFromTemp(oldData.file_path_1);
      }
    }
    let requestDetails = {
      page_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
    });
    if (upRes > 0) {
      retStr = true;
      if (pageName == "service" || pageName == "success_story") {
        const checkTemp = !oldImag ? false : oldImag.includes("/temp");
        if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
      }
      if (pageName == "more_about_us" || pageName == "awards" || pageName == "news_event") {
        const checkTempC = !oldImagC ? false : oldImagC.includes("/temp");
        if (checkTempC) await customFileHelper.copyFile(oldImagC, oldData.file_path_1);
      }
    }
  } else if (pageKey == `${pageName}.contact_info`) {
    let requestDetails = {
      page_value: tempSitePage.page_value,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (pageKey == `${pageName}.partner_text`) {
    let requestDetails = {
      page_value: tempSitePage.page_value,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (pageKey == `about_us.main_content`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let oldImag = "";
    if (oldData && oldData.file_path) {
      oldImag = oldData.file_path ?? "";
      oldData.file_path = !oldData.file_path
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path);
    }
    let oldImagC = "";
    if (oldData && oldData.file_path_1) {
      oldImagC = oldData.file_path_1 ?? "";
      oldData.file_path_1 = !oldData.file_path_1
        ? null
        : await customFileHelper.getOriginalPathFromTemp(oldData.file_path_1);
    }
    let requestDetails = {
      page_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !oldImag ? false : oldImag.includes("/temp");
      if (checkTemp) await customFileHelper.copyFile(oldImag, oldData.file_path);
      const checkTempC = !oldImagC ? false : oldImagC.includes("/temp");
      if (checkTempC) await customFileHelper.copyFile(oldImagC, oldData.file_path_1);
    }
  } else if (pageKey == `about_us.career_cta`) {
    const oldData = tempSitePage.page_value ? JSON.parse(tempSitePage.page_value) : [];
    let fileMoves = [];
    let files = [];
    if (oldData && oldData.files && oldData.files.length > 0) {
      for (const eachFile of oldData.files) {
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
    oldData.files = files;
    let requestDetails = {
      page_value: oldData ? JSON.stringify(oldData) : null,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSitePage.site_page_id },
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
  } else {
    let requestDetails = {
      setting_value: tempSiteSetting.setting_value,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.sitePage.update(requestDetails, {
      where: { id: tempSiteSetting.site_page_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
