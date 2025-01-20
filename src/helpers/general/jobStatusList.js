export const jobStatusList = async (key = null) => {
  const listArr = {
    open: "Open",
    closed: "Closed"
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
