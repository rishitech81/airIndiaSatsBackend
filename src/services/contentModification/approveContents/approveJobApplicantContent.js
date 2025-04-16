import model from "../../../models/index.js";
import { customDateTimeHelper } from "../../../helpers/index.js";

export const approveJobApplicantContent = async (action, tempJobApplicant, loginUserId) => {
  let retStr = false;
  if (action == "edit") {
    let requestDetails = {
      applicant_status: !tempJobApplicant.applicant_status
        ? null
        : tempJobApplicant.applicant_status,
      remarks: !tempJobApplicant.remarks ? null : tempJobApplicant.remarks,
      updated_at: await customDateTimeHelper.getCurrentDateTime(),
      updated_by: loginUserId,
    };
    const [upRes] = await model.jobApplicant.update(requestDetails, {
      where: { id: tempJobApplicant.job_applicant_id },
    });
    if (upRes > 0) {
      retStr = true;
    }
  }
  return retStr;
};
