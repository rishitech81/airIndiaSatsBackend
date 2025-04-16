import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";
import { v4 as uuidv4 } from "uuid";

export const approveCredentialCertificateContent = async (action, tempCertificate, loginUserId) => {
  let retStr = false;
  if (action == "add") {
    const totalCertificate = await model.certificate.max("list_order");
    let listOrder = (totalCertificate ?? 0) + 1;
    let inputDetails = {
      uuid: tempCertificate.uuid ?? uuidv4(),
      name: !tempCertificate.name ? null : tempCertificate.name,
      list_order: listOrder,
      status: !tempCertificate.status ? null : tempCertificate.status,
      created_at: tempCertificate.created_at,
      created_by: tempCertificate.created_by,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const insRes = await model.certificate.create(inputDetails);
    if (insRes && insRes.id) {
      await model.tempCertificate.update(
        {
          credential_id: insRes.id,
          updated_at: await customDateTimeHelper.getCurrentDateTime(),
          updated_by: loginUserId,
        },
        {
          where: { id: tempCertificate.id },
        },
      );
      retStr = true;
    }
  } else if (action == "edit") {
    let requestDetails = {
      name: !tempCertificate.name ? null : tempCertificate.name,
      status: !tempCertificate.status ? null : tempCertificate.status,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.certificate.update(requestDetails, {
      where: { id: tempCertificate.certificate_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  } else if (action == "delete") {
    const desRes = await model.certificate.destroy({
      where: { id: tempCertificate.certificate_id },
    });
    if (desRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
