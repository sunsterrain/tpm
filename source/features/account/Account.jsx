import "react-tooltip";
import { CloudSyncTabList } from "./CloudSyncTabList.jsx";
import {
  handlePagehide,
  TRACKING_FIELD_CODES,
  TRACKING_EVENT_CODES,
} from "./accountHelpers.js";

Object.fromEntries(
  Object.entries(TRACKING_EVENT_CODES).map(([key, code]) => [code, key]),
);

Object.fromEntries(
  Object.entries(TRACKING_FIELD_CODES).map(([key, code]) => [code, key]),
);

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", handlePagehide);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      handlePagehide();
    }
  });
}

export function Account({
  licensePayload,
  allowCloudSubscription,
  onNavigateToKB,
}) {
  return (
    <CloudSyncTabList
      licensePayload={licensePayload}
      allowCloudSubscription={allowCloudSubscription}
      onNavigateToKB={onNavigateToKB}
    />
  );
}
