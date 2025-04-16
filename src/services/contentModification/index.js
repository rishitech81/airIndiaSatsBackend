import { addRequest } from "./addRequest.js";
import { rejectContent } from "./rejectContent.js";
import { approveContent } from "./approveContent.js";
import { checkForPendingRequest } from "./checkForPendingRequest.js";
import * as contentDetails from "./contentDetails/index.js";
import * as approveContents from "./approveContents/index.js";

export { addRequest, rejectContent, approveContent, checkForPendingRequest };
export default { contentDetails, approveContents };
