import path from "path";
import fs from "fs";

export const copyFile = async (sourceFilePath, destinationFilePath) => {
  let retStr = false;
  try {
    const exists = fs.existsSync(sourceFilePath);
    if (exists) {
      const desexists = fs.existsSync(destinationFilePath);
      if (!desexists) {
        const data = fs.readFileSync(sourceFilePath);
        fs.writeFileSync(destinationFilePath, data);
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
