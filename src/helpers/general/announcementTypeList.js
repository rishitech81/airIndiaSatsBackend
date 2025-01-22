export const announcementTypeList = async (key = null) => {
  const listArr = {
    announcement: "Announcement",
    news: "News",
    notice: "Notice",
    event: "Event"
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
