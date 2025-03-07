export const announcementTypeList = async (key = null) => {
  const listArr = {
    "Under Secondary": "Under Secondary",
    Secondary: "Secondary",
    "Senior Secondary": "Senior Secondary",
    Diploma: "Diploma",
    "Under Graduate": "Under Graduate",
    "Post Graduate": "Post Graduate",
    "M.Phil.": "M.Phil.",
    "Ph.D.": "Ph.D.",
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
