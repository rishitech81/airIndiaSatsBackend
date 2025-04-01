export const getOriginalPathFromTemp = async (sourceFilePath) => {
  let retStr = "";
  if (sourceFilePath) {
    retStr = sourceFilePath.replace("/temp", "");
  }
  return retStr;
};
