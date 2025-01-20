export const jobApplicantStatusList = async (key = null) => {
  const listArr = {
    applied: "Applied",
    under_review: "Under Review",
    shortlisted: "Shortlisted",
    interview_scheduled: "Interview Scheduled",
    interviewed: "Interviewed",
    offer_extended: "Offer Extended",
    accepted: "Accepted",
    rejected: "Rejected",
    on_hold: "On Hold"
  };

  if (key) {
    let retStr = "";
    if (listArr[key]) {
      retStr = listArr[key];
    }
    return retStr;
  } else {
    return listArr;
  }
};
