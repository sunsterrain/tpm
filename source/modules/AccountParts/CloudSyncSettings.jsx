import { StackedDocumentsIcon } from "../icons/StackedDocumentsIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ShuffleIcon } from "../icons/ShuffleIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import {
  resolveI18nLocale,
  StorageBreakdownLimitUsageBytesView,
  WarningTriangleIcon,
  StackedDocumentsIcon as WidthHeightView2,
  ChatBubbleDotsIcon,
  BookmarkBookIcon,
  RobotChatIcon,
} from "../Account.jsx";
import { ShareIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { resourceTypes, DATA_TYPE_LABEL_MESSAGES } from "../ChatUtilities.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { DateTimeFormatting } from "../i18n/DateTimeFormatting.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";

import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";

import { Text } from "../components/ui/Text.jsx";
import { ErrorMessage } from "../components/ui/ErrorMessage.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";

import { LinkButton } from "../components/ui/LinkButton.jsx";

import { DividedColumn } from "../components/common/DividedColumn.jsx";
import { DarkIconBadge } from "../components/common/DarkIconBadge.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";

import { AnchoredMenuPanel } from "../components/menus/AnchoredMenuPanel.jsx";
import { DangerMenuItem } from "../components/buttons/DangerMenuItem.jsx";
import { ExpandingRowButton } from "../components/buttons/ExpandingRowButton.jsx";
import { MistPanel } from "../components/layout/MistPanel.jsx";
import { SmallChevronRight } from "../components/icons/SmallChevronRight.jsx";
import { SyncMenuButton } from "../components/buttons/SyncMenuButton.jsx";
import { TinyGroupCaption } from "../components/text/TinyGroupCaption.jsx";
import {
  LastSyncText,
  SettingsCloudSyncButton,
  SettingsCloudSyncMenu,
  SettingsCloudSyncPendingButton,
  SettingsCloudSyncReviewUnsyncedButton,
  StorageLimitTag,
  StoredDataColumn,
  StoredDataText,
  SyncNowSection,
  SyncStatusSection,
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
  const numberFormat = new Intl.NumberFormat(i18n.locale, {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const numberFormat2 = new Intl.NumberFormat(i18n.locale, {
    style: "percent",
  });
  const {
    sync,
    reSyncEverything,
    syncError,
    syncDetails,
    syncLoading,
    syncStats,
  } = useSession();
  return (
    <Column gap="5">
      <MistPanel gap="5">
        <SyncStatusSection>
          <Column gap="2">
            <Paragraph leading="none" scale="base" weight="medium">
              <Trans id="moZ0VP" /* Sync Status */ />
            </Paragraph>
            {syncStats ? (
              <LastSyncText>
                <SidebarIconButton className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                <Text hidden className="sm:inline-block">
                  <Trans id="uWx2ZP" /* Last sync */ />:
                </Text>{" "}
                <span>
                  <span>
                    {new Date(syncStats.lastSyncAt).toLocaleString(i18nLocale)}
                  </span>{" "}
                  <Text hidden className="sm:inline-block">
                    (
                    {DateTimeFormatting(new Date(syncStats.lastSyncAt), {
                      locale: i18n.locale,
                    })}
                    )
                  </Text>
                </span>
              </LastSyncText>
            ) : (
              <Paragraph scale="xs" tone="bodyLight" layout="start">
                <Trans id="JtXkID" /* Last sync: Never */ />
              </Paragraph>
            )}
          </Column>
          <SyncNowSection>
            <SettingsCloudSyncButton
              data-element-id="settings-cloud-sync-button"
              onClick={sync}
              disabled={loading || syncLoading}
            >
              <RefreshIcon
                className={joinClassNames(
                  syncLoading || loading ? "animate-spin" : "",
                  "w-4 h-4",
                )}
              />
              <Trans id="lb_UU4" /* Sync now */ />
            </SettingsCloudSyncButton>
            <Dropdown position="relative">
              <SettingsCloudSyncMenu
                data-element-id="settings-cloud-sync-menu-button"
                disabled={loading || syncLoading}
              >
                <ChevronDownIcon className="w-4 h-4" />
              </SettingsCloudSyncMenu>
              <AnchoredMenuPanel
                data-element-id="settings-cloud-sync-menu"
                anchor="bottom end"
                width="200"
              >
                <MenuItem>
                  <SyncMenuButton
                    data-element-id="settings-cloud-sync-resync-menu-item"
                    onClick={reSyncEverything}
                  >
                    <ShuffleIcon aria-hidden="true" className="w-4 h-4" />
                    <Trans id="Mchxz_" /* Resync everything */ />
                  </SyncMenuButton>
                </MenuItem>
                <MenuItem>
                  <DangerMenuItem
                    data-element-id="settings-cloud-sync-clear-menu-item"
                    onClick={() => setShowClearAllWarning(true)}
                  >
                    <TrashIcon className="w-4 h-4" />
                    <Trans id="k_1j8x" /* Clear all storage */ />
                  </DangerMenuItem>
                </MenuItem>
              </AnchoredMenuPanel>
            </Dropdown>
          </SyncNowSection>
        </SyncStatusSection>
        {syncStats && showSyncStorageStats ? (
          <Column gap="2">
            <Row gap="2" justify={cloudUser?.orgID ? undefined : "between"}>
              <Row gap="2">
                <InlineRow
                  scale="xs"
                  weight="medium"
                  gap="1"
                  opacity={syncLoading ? "half" : undefined}
                >
                  <span>
                    {LocalizedFileSizeFormatter(syncStats.totalUsageBytes)}
                  </span>
                  /
                  <span>
                    {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                      ? _({
                          id: "NIuIk1" /* Unlimited */,
                        })
                      : LocalizedFileSizeFormatter(syncStats.limitUsageBytes)}
                  </span>
                  {syncStats.limitUsageBytes !== Number.MAX_SAFE_INTEGER &&
                  syncStats.limitUsageBytes > 0 ? (
                    <Text tone="soft">
                      (
                      {numberFormat.format(
                        syncStats.totalUsageBytes / syncStats.limitUsageBytes,
                      )}
                      )
                    </Text>
                  ) : null}
                </InlineRow>
              </Row>
              {syncStats?.isPaid || cloudUser?.orgID ? null : (
                <LinkButton
                  data-element-id="settings-cloud-sync-account-settings-button"
                  onClick={() => {
                    if (onSwitchToAccountSettings) {
                      onSwitchToAccountSettings();
                      setTimeout(() => {
                        const elementById = document.getElementById(
                          "buy-more-cloud-storage",
                        );
                        if (elementById) {
                          elementById.open = true;
                          elementById.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }
                      }, 500);
                    }
                  }}
                  variant="linkHover"
                  weight="semibold"
                  scale="xs"
                >
                  {"→ "}
                  <Trans id="ENL1AG" /* Get more storage */ />
                </LinkButton>
              )}
            </Row>
            <SplitRow gap="2">
              {cloudUser?.orgID || !syncStats.storageBreakdown ? null : (
                <StorageBreakdownLimitUsageBytesView
                  storageBreakdown={syncStats.storageBreakdown}
                  limitUsageBytes={syncStats.limitUsageBytes}
                  syncLoading={syncLoading}
                />
              )}
            </SplitRow>
          </Column>
        ) : null}
        {syncDetails?.unsyncedChats?.length ||
        (!syncLoading && (syncError || syncDetails?.pendingChangesCount)) ? (
          <Column gap="2">
            {!syncLoading && syncError ? (
              <ErrorMessage>{syncError}</ErrorMessage>
            ) : null}
            {syncDetails.unsyncedChats?.length ? (
              <WarningTriangleIconRow>
                <WarningTriangleIcon className="w-5 h-5 shrink-0 text-red-500" />
                <div className="flex-1 min-w-[12rem]">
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
                </div>
                <SettingsCloudSyncReviewUnsyncedButton
                  data-element-id="settings-cloud-sync-review-unsynced-button"
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("open-unsynced-chats"),
                    );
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
                <Trans
                  id="MOzDZS" /* pending changes(s) are not synced yet. Click to sync. */
                />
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
            <div>
              <TinyGroupCaption>
                <Trans id="a8bOgs" /* CLOUD DATA */ />
              </TinyGroupCaption>
              <DividedColumn>
                {[
                  {
                    id: "files",
                    value: resourceTypes.BLOB,
                    icon: WidthHeightView2,
                  },
                  {
                    id: "chats",
                    value: resourceTypes.CHAT,
                    icon: ChatBubbleDotsIcon,
                  },
                  {
                    id: "prompts",
                    value: resourceTypes.PROMPT,
                    icon: BookmarkBookIcon,
                  },
                  {
                    id: "characters",
                    value: resourceTypes.CHARACTER,
                    icon: RobotChatIcon,
                  },
                  {
                    id: "plugins",
                    value: resourceTypes.PLUGIN,
                    icon: ModularGridIcon,
                  },
                  ...(showKBTab
                    ? [
                        {
                          id: "knowledgeBase",
                          value: resourceTypes.KB,
                          icon: StackedDocumentsIcon,
                        },
                      ]
                    : []),
                ].map((item) => {
                  const _Views = item.icon;
                  const limitUsageBytes =
                    syncStats?.storageBreakdown?.[item.value.toLowerCase()] ||
                    0;
                  const storageBreakdown =
                    syncStats?.storageBreakdown &&
                    !syncError &&
                    limitUsageBytes > 0;
                  return (
                    <ExpandingRowButton
                      data-element-id="settings-cloud-sync-data-type-button"
                      data-element-key={item.value}
                      disabled={loading}
                      onClick={() => handleChangeType(item.value)}
                      key={item.value}
                    >
                      <InlineRow gap="2">
                        <DarkIconBadge>
                          <_Views className="w-3.5 h-3.5" />
                        </DarkIconBadge>
                        <span>
                          {i18n._(DATA_TYPE_LABEL_MESSAGES[item.value])}
                        </span>
                      </InlineRow>
                      <InlineRow
                        gap="2"
                        tone="bodyLight"
                        opacity={loading ? "half" : undefined}
                      >
                        {storageBreakdown ? (
                          <>
                            <span>
                              {LocalizedFileSizeFormatter(limitUsageBytes)}
                            </span>
                            {cloudUser?.orgID ? null : (
                              <StorageLimitTag>
                                {syncStats.limitUsageBytes > 0
                                  ? numberFormat.format(
                                      limitUsageBytes /
                                        syncStats.limitUsageBytes,
                                    )
                                  : numberFormat2.format(0)}
                              </StorageLimitTag>
                            )}
                          </>
                        ) : null}
                        <SmallChevronRight />
                      </InlineRow>
                    </ExpandingRowButton>
                  );
                })}
              </DividedColumn>
            </div>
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
                      <ShareIcon className="w-3.5 h-3.5" />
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
                      <TrashIcon className="w-3.5 h-3.5" />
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
