import model from "../../../models/index.js";
import { customDateTimeHelper, customFileHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveTenderContent = async (action, tempTender, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalRecord = await model.tender.max("list_order");
    let listOrder = (totalRecord ?? 0) + 1;

    let inputDetails = {
      uuid: tempTender.uuid ?? uuidv4(),
      tender_category_id: !tempTender.tender_category_id ? null : tempTender.tender_category_id,
      name: !tempTender.name ? null : tempTender.name,
      tender_no: !tempTender.tender_no ? null : tempTender.tender_no,
      description: !tempTender.description ? null : tempTender.description,
      start_at: !tempTender.start_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempTender.start_at, "YYYY-MM-DD"),
      end_at: !tempTender.end_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempTender.end_at, "YYYY-MM-DD"),
      attachment: !tempTender.attachment
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempTender.attachment),
      corrigendum_tender: !tempTender.corrigendum_tender ? "no" : tempTender.corrigendum_tender,
      corrigendum_start_at: !tempTender.corrigendum_start_at
        ? null
        : await customDateTimeHelper.changeDateFormat(
            tempTender.corrigendum_start_at,
            "YYYY-MM-DD",
          ),
      corrigendum_end_at: !tempTender.corrigendum_end_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempTender.corrigendum_end_at, "YYYY-MM-DD"),
      corrigendum_attachment: !tempTender.corrigendum_attachment
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempTender.corrigendum_attachment),
      list_order: listOrder,
      tender_status: tempTender.tender_status,
      status: tempTender.status,
      created_at: tempTender.created_at,
      created_by: tempTender.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.tender.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempTender.update(
        {
          tender_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempTender.id },
        },
      );
      retStr = true;
      const checkTemp = !tempTender.attachment ? false : tempTender.attachment.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempTender.attachment, inputDetails.attachment);
      const checkTempC = !tempTender.corrigendum_attachment
        ? false
        : tempTender.corrigendum_attachment.includes("/temp");
      if (checkTempC)
        await customFileHelper.copyFile(
          tempTender.corrigendum_attachment,
          inputDetails.corrigendum_attachment,
        );
    }
  } else if (action == "edit") {
    let requestDetails = {
      tender_category_id: !tempTender.tender_category_id ? null : tempTender.tender_category_id,
      name: !tempTender.name ? null : tempTender.name,
      tender_no: !tempTender.tender_no ? null : tempTender.tender_no,
      description: !tempTender.description ? null : tempTender.description,
      start_at: !tempTender.start_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempTender.start_at, "YYYY-MM-DD"),
      end_at: !tempTender.end_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempTender.end_at, "YYYY-MM-DD"),
      attachment: !tempTender.attachment
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempTender.attachment),
      corrigendum_tender: !tempTender.corrigendum_tender ? "no" : tempTender.corrigendum_tender,
      corrigendum_start_at: !tempTender.corrigendum_start_at
        ? null
        : await customDateTimeHelper.changeDateFormat(
            tempTender.corrigendum_start_at,
            "YYYY-MM-DD",
          ),
      corrigendum_end_at: !tempTender.corrigendum_end_at
        ? null
        : await customDateTimeHelper.changeDateFormat(tempTender.corrigendum_end_at, "YYYY-MM-DD"),
      corrigendum_attachment: !tempTender.corrigendum_attachment
        ? null
        : await customFileHelper.getOriginalPathFromTemp(tempTender.corrigendum_attachment),
      list_order: tempTender.list_order,
      tender_status: tempTender.tender_status,
      status: tempTender.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.tender.update(requestDetails, {
      where: { id: tempTender.tender_id },
    });
    if (upRes > 0) {
      retStr = true;
      const checkTemp = !tempTender.attachment ? false : tempTender.attachment.includes("/temp");
      if (checkTemp)
        await customFileHelper.copyFile(tempTender.attachment, requestDetails.attachment);
      const checkTempC = !tempTender.corrigendum_attachment
        ? false
        : tempTender.corrigendum_attachment.includes("/temp");
      if (checkTempC)
        await customFileHelper.copyFile(
          tempTender.corrigendum_attachment,
          requestDetails.corrigendum_attachment,
        );
    }
  } else if (action == "delete") {
    const desRes = await model.tender.destroy({
      where: { id: tempTender.tender_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
