import { Box } from "../../shared/ui/Box.jsx";
import { CloudSyncStatusPanel } from "./CloudSyncStatusPanel.jsx";
import { CloudStorageUsagePanel } from "./CloudStorageUsagePanel.jsx";
import { CloudDataTypeTabs } from "./CloudDataTypeTabs.jsx";

import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";

import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.jsx";

import { resolveI18nLocale } from "./accountHelpers.ts";
import { ShareNodesIcon } from "../../shared/icons/ShareNodesIcon.jsx";

import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";

import { Column } from "../../shared/ui/Column.jsx";

import { ErrorMessage } from "../../shared/ui/ErrorMessage.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";

import { DividedColumn } from "../../shared/ui/common/DividedColumn.jsx";
import { DarkIconBadge } from "./ui/DarkIconBadge.jsx";

import { ExpandingRowButton } from "./ui/ExpandingRowButton.jsx";
import { MistPanel } from "./ui/MistPanel.jsx";
import { SmallChevronRight } from "./ui/SmallChevronRight.jsx";

import { TinyGroupCaption } from "./ui/TinyGroupCaption.jsx";
import {
  SettingsCloudSyncPendingButton,
  SettingsCloudSyncReviewUnsyncedButton,
  StoredDataColumn,
  StoredDataText,
  SyncUnavailableColumn,
  WarningTriangleIconRow,
} from "./CloudSyncSettingsElements.jsx";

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
}) {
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
