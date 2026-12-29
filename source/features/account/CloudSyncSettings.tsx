import { Box } from "../../shared/ui/Box.tsx";
import { CloudSyncStatusPanel } from "./CloudSyncStatusPanel.tsx";
import { CloudStorageUsagePanel } from "./CloudStorageUsagePanel.tsx";
import { CloudDataTypeTabs } from "./CloudDataTypeTabs.tsx";

import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";

import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.tsx";

import { resolveI18nLocale } from "./accountHelpers.ts";
import { ShareNodesIcon } from "../../shared/icons/ShareNodesIcon.tsx";

import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";

import { Column } from "../../shared/ui/Column.tsx";

import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";

import { DividedColumn } from "../../shared/ui/common/DividedColumn.tsx";
import { DarkIconBadge } from "./ui/DarkIconBadge.tsx";

import { ExpandingRowButton } from "./ui/ExpandingRowButton.tsx";
import { MistPanel } from "./ui/MistPanel.tsx";
import { SmallChevronRight } from "./ui/SmallChevronRight.tsx";

import { TinyGroupCaption } from "./ui/TinyGroupCaption.tsx";
import {
  SettingsCloudSyncPendingButton,
  SettingsCloudSyncReviewUnsyncedButton,
  StoredDataColumn,
  StoredDataText,
  SyncUnavailableColumn,
  WarningTriangleIconRow,
} from "./CloudSyncSettingsElements.tsx";
import type { CloudUser } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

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
  const { i18n, _ } = useLingui();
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
    <Column gap="5">
      <MistPanel gap="5">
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
          <Column gap="2">
            {!syncLoading && syncError ? <ErrorMessage>{syncError}</ErrorMessage> : null}
            {syncDetails.unsyncedChats?.length ? (
              <WarningTriangleIconRow>
                <SmallWarningTriangleIcon size="5" noShrink tone="red-500" />
                <Box grow minWidth="12rem">
                  <Paragraph scale="sm" weight="semibold" tone="dangerInk">
                    <Trans
                      id="DoTv0a"
                      /* {0} chats could not be synced */ values={{
                        0: syncDetails.unsyncedChats.length,
                      }}
                    />
                  </Paragraph>
                  <p className="text-xs text-red-700/80 dark:text-red-300/80">
                    <Trans
                      id="b2Rfvo" /* Your local copies are still available. Review them and export a backup. */
                    />
                  </p>
                </Box>
                <SettingsCloudSyncReviewUnsyncedButton
                  data-element-id="settings-cloud-sync-review-unsynced-button"
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("open-unsynced-chats"));
                  }}
                >
                  <Trans id="5k0NLb" /* Review */ />
                </SettingsCloudSyncReviewUnsyncedButton>
              </WarningTriangleIconRow>
            ) : null}
            {!syncLoading && syncError && syncDetails.pendingChangesCount ? (
              <SettingsCloudSyncPendingButton
                data-element-id="settings-cloud-sync-pending-button"
                onClick={() => {
                  sync();
                }}
              >
                {"⚠️ "}
                {syncDetails.pendingChangesCount}{" "}
                <Trans id="MOzDZS" /* pending changes(s) are not synced yet. Click to sync. */ />
              </SettingsCloudSyncPendingButton>
            ) : null}
          </Column>
        ) : null}
        {syncDetails.blobUploadStatus?.pending ? (
          <SyncUnavailableColumn>
            <span>
              <Trans
                id="tf7iKV"
                /* ⚠️ Unable to sync {0} attachment(s). Details: {1} */ values={{
                  0: syncDetails.blobUploadStatus.pending,
                  1: syncDetails.blobUploadStatus?.error?.message,
                }}
              />
            </span>
            {syncDetails.blobUploadStatus?.blobLocationDescription ? (
              <span>
                <Trans
                  id="ZCTwEP"
                  /* Attachment location: {0} */ values={{
                    0: syncDetails.blobUploadStatus?.blobLocationDescription,
                  }}
                />
              </span>
            ) : null}
          </SyncUnavailableColumn>
        ) : null}
      </MistPanel>
      {syncStats ? (
        <StoredDataColumn>
          <StoredDataText>
            <Trans id="e8D3h2" /* Stored Data */ />
          </StoredDataText>
          <Column gap="4">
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
                <Trans id="lM3ekR" /* OTHERS */ />
              </TinyGroupCaption>
              <DividedColumn>
                <ExpandingRowButton
                  data-element-id="settings-cloud-sync-shared-links-button"
                  onClick={() => setShowSharedLinksManagement(true)}
                >
                  <InlineRow gap="2">
                    <DarkIconBadge>
                      <ShareNodesIcon size="3.5" />
                    </DarkIconBadge>
                    <span>
                      <Trans id="4-XAJf" /* Shared Links */ />
                    </span>
                  </InlineRow>
                  <InlineRow tone="bodyLight" gap="2">
                    <SmallChevronRight />
                  </InlineRow>
                </ExpandingRowButton>
                <ExpandingRowButton
                  data-element-id="settings-cloud-sync-recently-deleted-button"
                  onClick={() => setShowRecentlyDeleted(true)}
                >
                  <InlineRow gap="2">
                    <DarkIconBadge>
                      <TrashIcon size="3.5" />
                    </DarkIconBadge>
                    <span>
                      <Trans id="0TGy7N" /* Recently Deleted */ />
                    </span>
                  </InlineRow>
                  <InlineRow tone="bodyLight" gap="2">
                    <SmallChevronRight />
                  </InlineRow>
                </ExpandingRowButton>
              </DividedColumn>
            </div>
          </Column>
        </StoredDataColumn>
      ) : null}
    </Column>
  );
}
