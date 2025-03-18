export const stripHtmlAndLimit = (text, maxLength = 150) => {
  let retStr = "";
  if (text) {
    // Remove HTML tags using a regular expression
    const strippedText = text.replace(/<[^>]*>/g, "");
    // Trim the text to the specified maximum length
    const trimmedText = strippedText.substring(0, maxLength);
    // Optionally, add ellipsis if the text was truncated
    retStr = trimmedText.length < strippedText.length ? trimmedText + "..." : trimmedText;
  }
  return retStr;
};
