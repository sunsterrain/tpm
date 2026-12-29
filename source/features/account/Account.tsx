import "react-tooltip";
import { CloudSyncTabList } from "./CloudSyncTabList.tsx";
import { handlePagehide, TRACKING_FIELD_CODES, TRACKING_EVENT_CODES } from "./accountHelpers.ts";
import type { LicensePayload } from "../../shared/types";

Object.fromEntries(Object.entries(TRACKING_EVENT_CODES).map(([key, code]) => [code, key]));

Object.fromEntries(Object.entries(TRACKING_FIELD_CODES).map(([key, code]) => [code, key]));

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", handlePagehide);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      handlePagehide();
    }
  });
}

interface AccountProps {
  licensePayload: LicensePayload | undefined;
  allowCloudSubscription: boolean | undefined;
  onNavigateToKB: () => void;
}

export function Account({ licensePayload, allowCloudSubscription, onNavigateToKB }: AccountProps) {
  return (
    <CloudSyncTabList
      licensePayload={licensePayload!}
      allowCloudSubscription={allowCloudSubscription!}
      onNavigateToKB={onNavigateToKB}
    />
  );
}
