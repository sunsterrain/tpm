import { BackButton } from "./ui/BackButton.tsx";
import { Trans } from "@lingui/react";

import { MistPanel } from "./ui/MistPanel.tsx";

import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";

import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.tsx";
import type { SyncStats } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface KnowledgeBaseSyncViewProps {
  setActiveView: Dispatch<SetStateAction<string>>;
  syncStats: SyncStats | null;
  numberFormat: Intl.NumberFormat;
  onNavigateToKB: () => void;
}

export function KnowledgeBaseSyncView({
  setActiveView,
  syncStats,
  numberFormat,
  onNavigateToKB,
}: KnowledgeBaseSyncViewProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-y-4">
        <BackButton
          data-element-id="cloud-sync-kb-back-button"
          onClick={() => {
            setActiveView("MAIN");
          }}
        >
          <Trans id={"Back to Cloud Sync & Backup"} />
        </BackButton>
        <h3 className="text-xl font-bold">
          <Trans id="Knowledge Base" />
        </h3>
      </div>
      <MistPanel>
        <div className="flex items-center flex-row gap-2">
          <p className="leading-none text-base font-medium">
            <Trans id="Usage" />
          </p>
          <span className="text-slate-600 dark:text-slate-300 gap-2 items-center flex-row">
            <span>{LocalizedFileSizeFormatter(syncStats?.totalKBUsageBytes || 0)}</span>{" "}
            {syncStats?.totalUsageBytes ? (
              <Trans
                id="({0}% of total usage)"
                values={{
                  0: numberFormat.format(
                    ((syncStats?.totalKBUsageBytes || 0) / syncStats.totalUsageBytes) * 100,
                  ),
                }}
              />
            ) : null}
          </span>
        </div>
        <div className="space-y-3">
          <div className="text-sm text-slate-600 dark:text-slate-300o">
            <Trans id="This section shows storage used by your Knowledge Base (KB) documents. To add, or delete KB documents, please open the main Knowledge Base tab." />
          </div>
          <div>
            <DestructiveConfirmButton
              data-element-id="cloud-sync-open-kb-button"
              onClick={() => {
                onNavigateToKB();
              }}
              className="gap-2"
              variant="blue"
            >
              <Trans id="Open Knowledge Base" />
            </DestructiveConfirmButton>
          </div>
        </div>
      </MistPanel>
    </div>
  );
}
