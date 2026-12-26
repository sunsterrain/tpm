import { trackVercelEvent } from "../../../account/accountHelpers.js";

/** Count a click on one of the buttons next to the message box. */
export const trackPinnedAction = (type) => trackVercelEvent("pinned-input-actions", { type });
