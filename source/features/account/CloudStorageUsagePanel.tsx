import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Trans, useLingui } from "@lingui/react";

import { StorageUsageSummary } from "./StorageUsageSummary.tsx";
import type { CloudUser, SyncStats } from "../../shared/types";

interface CloudStorageUsagePanelProps {
  cloudUser: CloudUser;
  syncLoading: boolean;
  syncStats: SyncStats;
  percentFormat: Intl.NumberFormat;
  onSwitchToAccountSettings: () => void;
}

export function CloudStorageUsagePanel({
  cloudUser,
  syncLoading,
  syncStats,
  percentFormat,
  onSwitchToAccountSettings,
}: CloudStorageUsagePanelProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex flex-col gap-2">
      <div className={`flex items-center gap-2 ${cloudUser?.orgID ? "" : "justify-between"}`}>
        <div className="flex items-center gap-2">
          <span
            className={`flex items-center text-xs font-medium gap-1 ${syncLoading ? "opacity-50" : ""}`}
          >
            <span>{LocalizedFileSizeFormatter(syncStats.totalUsageBytes)}</span>/
            <span>
              {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                ? translate("Unlimited")
                : LocalizedFileSizeFormatter(syncStats.limitUsageBytes)}
            </span>
            {syncStats.limitUsageBytes !== Number.MAX_SAFE_INTEGER &&
            syncStats.limitUsageBytes > 0 ? (
              <span className="text-slate-500 dark:text-slate-400">
                ({percentFormat.format(syncStats.totalUsageBytes / syncStats.limitUsageBytes)})
              </span>
            ) : null}
          </span>
        </div>
        {syncStats?.isPaid || cloudUser?.orgID ? null : (
          <LinkButton
            data-element-id="settings-cloud-sync-account-settings-button"
            onClick={() => {
              if (onSwitchToAccountSettings) {
                onSwitchToAccountSettings();
                setTimeout(() => {
                  const buyMoreSection: any = document.getElementById("buy-more-cloud-storage");
                  if (buyMoreSection) {
                    buyMoreSection.open = true;
                    buyMoreSection.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }, 500);
              }
            }}
            variant="linkHover"
            className="font-semibold text-xs"
          >
            {"→ "}
            <Trans id="Get more storage" />
          </LinkButton>
        )}
      </div>
      <div className="flex justify-between items-center gap-2">
        {cloudUser?.orgID || !syncStats.storageBreakdown ? null : (
          <StorageUsageSummary
            storageBreakdown={syncStats.storageBreakdown}
            limitUsageBytes={syncStats.limitUsageBytes}
            syncLoading={syncLoading}
          />
        )}
      </div>
    </div>
  );
}
