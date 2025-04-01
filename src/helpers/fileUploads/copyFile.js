import path from "path";
import fs from "fs";

export const copyFile = async (sourceFilePath, destinationFilePath) => {
  let retStr = false;
  try {
    const exists = await fs.pathExists(sourceFilePath);
    if (exists) {
      const desexists = await fs.pathExists(destinationFilePath);
      if (!desexists) {
        await fs.copy(sourceFilePath, destinationFilePath);
        retStr = true;
      } else {
        console.log(`Destination file already exist: ${sourceFilePath}`);
      }
    } else {
      console.log(`Source file does not exist: ${sourceFilePath}`);
    }
    return retStr;
  } catch (err) {
    console.error("Error copying file:", err);
    return retStr;
  }
};
