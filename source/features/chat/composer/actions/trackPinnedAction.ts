import { trackVercelEvent } from "../../../account/accountHelpers.ts";

/** Count a click on one of the buttons next to the message box. */
export const trackPinnedAction = (type: string) =>
  trackVercelEvent("pinned-input-actions", { type });
