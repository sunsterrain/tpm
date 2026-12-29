import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { CloudSyncStatusPanel } from "./CloudSyncStatusPanel.tsx";
import { CloudStorageUsagePanel } from "./CloudStorageUsagePanel.tsx";
import { CloudDataTypeTabs } from "./CloudDataTypeTabs.tsx";

import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";

import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.tsx";

import { resolveI18nLocale } from "./accountHelpers.ts";
import { ShareNodesIcon } from "../../shared/icons/ShareNodesIcon.tsx";

import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";

import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";

import { DividedColumn } from "../../shared/ui/common/DividedColumn.tsx";
import { DarkIconBadge } from "./ui/DarkIconBadge.tsx";

import { ExpandingRowButton } from "./ui/ExpandingRowButton.tsx";

import { SmallChevronRight } from "./ui/SmallChevronRight.tsx";

import { TinyGroupCaption } from "./ui/TinyGroupCaption.tsx";

import type { CloudUser } from "../../shared/types";

interface CloudSyncSettingsProps {
  showKBTab: boolean;
  handleChangeType: (dataType: string) => void;
  setShowClearAllWarning: Dispatch<SetStateAction<boolean>>;
  loading: boolean;
  cloudUser: CloudUser;
  setShowSharedLinksManagement: (value: boolean) => void;
  setShowRecentlyDeleted: (value: boolean) => void;
  onSwitchToAccountSettings: () => void;
  showSyncStorageStats: boolean;
}

export function CloudSyncSettings({
  showKBTab,
  handleChangeType,
  setShowClearAllWarning,
  loading,
  cloudUser,
  setShowSharedLinksManagement,
  setShowRecentlyDeleted,
  onSwitchToAccountSettings,
  showSyncStorageStats,
}: CloudSyncSettingsProps) {
  const { i18n, _: translate } = useLingui();
  const i18nLocale = resolveI18nLocale(i18n);
  const percentFormat = new Intl.NumberFormat(i18n.locale, {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const wholePercentFormat = new Intl.NumberFormat(i18n.locale, {
    style: "percent",
  });
  const { sync, reSyncEverything, syncError, syncDetails, syncLoading, syncStats } = useSession();
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-5 p-4 rounded-xl bg-slate-50 dark:bg-white/5">
        <CloudSyncStatusPanel
          syncStats={syncStats}
          i18nLocale={i18nLocale}
          sync={sync}
          loading={loading}
          syncLoading={syncLoading}
          reSyncEverything={reSyncEverything}
          setShowClearAllWarning={setShowClearAllWarning}
        />
        {syncStats && showSyncStorageStats ? (
          <CloudStorageUsagePanel
            cloudUser={cloudUser}
            syncLoading={syncLoading}
            syncStats={syncStats}
            percentFormat={percentFormat}
            onSwitchToAccountSettings={onSwitchToAccountSettings}
          />
        ) : null}
        {syncDetails?.unsyncedChats?.length ||
        (!syncLoading && (syncError || syncDetails?.pendingChangesCount)) ? (
          <div className="flex flex-col gap-2">
            {!syncLoading && syncError ? <ErrorMessage>{syncError}</ErrorMessage> : null}
            {syncDetails.unsyncedChats?.length ? (
              <WarningTriangleIconRow>
                <SmallWarningTriangleIcon className="w-5 h-5 shrink-0 text-red-500" />
                <div className="flex-1 min-w-[12rem]">
                  <p className="text-sm font-semibold text-red-700 dark:text-red-400">
                    <Trans
                      id="{0, plural, one {# chat could not be synced} other {# chats could not be synced}}"
                      values={{
                        0: syncDetails.unsyncedChats.length,
                      }}
                    />
                  </p>
                  <p className="text-xs text-red-700/80 dark:text-red-300/80">
                    <Trans id="Your local copies are still available. Review them and export a backup." />
                  </p>
                </div>
                <SettingsCloudSyncReviewUnsyncedButton
                  data-element-id="settings-cloud-sync-review-unsynced-button"
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("open-unsynced-chats"));
                  }}
                >
                  <Trans id="Review" />
                </SettingsCloudSyncReviewUnsyncedButton>
              </WarningTriangleIconRow>
            ) : null}
            {!syncLoading && syncError && syncDetails.pendingChangesCount ? (
              <Button
                className="text-xs focus-visible:outline-offset-2 w-fit hover:underline text-orange-600 dark:text-orange-500 focus-visible:outline-orange-600"
                data-element-id="settings-cloud-sync-pending-button"
                onClick={() => {
                  sync();
                }}
              >
                {"⚠️ "}
                {syncDetails.pendingChangesCount}{" "}
                <Trans id="pending changes(s) are not synced yet. Click to sync." />
              </Button>
            ) : null}
          </div>
        ) : null}
        {syncDetails.blobUploadStatus?.pending ? (
          <div className="flex flex-col text-orange-500 text-xs text-start gap-2">
            <span>
              <Trans
                id="⚠️ Unable to sync {0} attachment(s). Details: {1}"
                values={{
                  0: syncDetails.blobUploadStatus.pending,
                  1: syncDetails.blobUploadStatus?.error?.message,
                }}
              />
            </span>
            {syncDetails.blobUploadStatus?.blobLocationDescription ? (
              <span>
                <Trans
                  id="Attachment location: {0}"
                  values={{
                    0: syncDetails.blobUploadStatus?.blobLocationDescription,
                  }}
                />
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
      {syncStats ? (
        <div className="flex flex-col gap-5 px-4 py-2 bg-slate-50 dark:bg-white/5 rounded-xl">
          <p className="leading-none pt-2 text-base font-medium">
            <Trans id="Stored Data" />
          </p>
          <div className="flex flex-col gap-4">
            <CloudDataTypeTabs
              showKBTab={showKBTab}
              syncStats={syncStats}
              syncError={syncError}
              loading={loading}
              handleChangeType={handleChangeType}
              cloudUser={cloudUser}
              percentFormat={percentFormat}
              wholePercentFormat={wholePercentFormat}
            />
            <div>
              <TinyGroupCaption>
                <Trans id="OTHERS" />
              </TinyGroupCaption>
              <DividedColumn>
                <ExpandingRowButton
                  data-element-id="settings-cloud-sync-shared-links-button"
                  onClick={() => setShowSharedLinksManagement(true)}
                >
                  <span className="flex items-center gap-2">
                    <DarkIconBadge>
                      <ShareNodesIcon className="w-3.5 h-3.5" />
                    </DarkIconBadge>
                    <span>
                      <Trans id="Shared Links" />
                    </span>
                  </span>
                  <span className="flex items-center text-slate-600 dark:text-slate-300 gap-2">
                    <SmallChevronRight />
                  </span>
                </ExpandingRowButton>
                <ExpandingRowButton
                  data-element-id="settings-cloud-sync-recently-deleted-button"
                  onClick={() => setShowRecentlyDeleted(true)}
                >
                  <span className="flex items-center gap-2">
                    <DarkIconBadge>
                      <TrashIcon className="w-3.5 h-3.5" />
                    </DarkIconBadge>
                    <span>
                      <Trans id="Recently Deleted" />
                    </span>
                  </span>
                  <span className="flex items-center text-slate-600 dark:text-slate-300 gap-2">
                    <SmallChevronRight />
                  </span>
                </ExpandingRowButton>
              </DividedColumn>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function WarningTriangleIconRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-red-200 bg-red-50 p-3 dark:border-red-500/30 dark:bg-red-500/10"
      {...props}
    />
  );
}

function SettingsCloudSyncReviewUnsyncedButton(props: ButtonProps) {
  return (
    <Button
      variant="red"
      className="rounded-lg font-semibold transition-colors text-xs px-3 py-1.5 shrink-0 focus-visible:outline-offset-2 focus-visible:outline focus-visible:outline-2"
      {...props}
    />
  );
}
