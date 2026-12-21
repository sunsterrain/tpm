import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { StackedDocumentsIcon } from "../icons/StackedDocumentsIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ShuffleIcon } from "../icons/ShuffleIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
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
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Column2, Column4 } from "../components/layout/Column.jsx";
import { SettingsCloudSyncButton } from "../components/buttons/SettingsCloudSyncButton.jsx";
import { SettingsCloudSyncResyncMenuItem } from "../components/buttons/SettingsCloudSyncResyncMenuItem.jsx";
import { SettingsCloudSyncClearMenuItem } from "../components/buttons/SettingsCloudSyncClearMenuItem.jsx";
import { Row2, RowBetween2 } from "../components/layout/Row.jsx";
import { SettingsCloudSyncAccountSettingsButton } from "../components/buttons/SettingsCloudSyncAccountSettingsButton.jsx";
import { SettingsCloudSyncReviewUnsyncedButton } from "../components/buttons/SettingsCloudSyncReviewUnsyncedButton.jsx";
import { SettingsCloudSyncPendingButton } from "../components/buttons/SettingsCloudSyncPendingButton.jsx";
import { DividedColumn } from "../components/surfaces/Divider.jsx";
import { SettingsCloudSyncDataTypeButton } from "../components/buttons/SettingsCloudSyncDataTypeButton.jsx";
import { SettingsCloudSyncSharedLinksButton } from "../components/buttons/SettingsCloudSyncSharedLinksButton.jsx";
import { SettingsCloudSyncRecentlyDeletedButton } from "../components/buttons/SettingsCloudSyncRecentlyDeletedButton.jsx";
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
  let { i18n, _: _ } = useLingui(),
    i18nLocale = resolveI18nLocale(i18n),
    value = new Intl.NumberFormat(i18n.locale, {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }),
    value2 = new Intl.NumberFormat(i18n.locale, {
      style: "percent",
    }),
    { sync, reSyncEverything, syncError, syncDetails, syncLoading, syncStats } =
      useSession();
  return (
    <div className="flex flex-col gap-5">
      <div className="gap-5 p-4 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl">
        <div className="flex flex-row sm:items-center sm:justify-between gap-4">
          <Column2>
            <p className="leading-none text-base font-medium">
              <Trans id="moZ0VP" />
            </p>
            {syncStats ? (
              <p className="flex flex-wrap items-center gap-1 text-xs text-slate-600 dark:text-slate-300 text-start">
                <SidebarIconButton className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                <span className="hidden sm:inline-block">
                  <Trans id="uWx2ZP" />:
                </span>{" "}
                <span>
                  <span>
                    {new Date(syncStats.lastSyncAt).toLocaleString(i18nLocale)}
                  </span>{" "}
                  <span className="hidden sm:inline-block">
                    (
                    {DateTimeFormatting(new Date(syncStats.lastSyncAt), {
                      locale: i18n.locale,
                    })}
                    )
                  </span>
                </span>
              </p>
            ) : (
              <p className="text-xs text-slate-600 dark:text-slate-300 text-start">
                <Trans id="JtXkID" />
              </p>
            )}
          </Column2>
          <div className="ms-auto inline-flex rounded-md items-stretch">
            <SettingsCloudSyncButton
              onClick={sync}
              disabled={loading || syncLoading}
            >
              <RefreshIcon
                className={JoinClassNames(
                  syncLoading || loading ? "animate-spin" : "",
                  "w-4 h-4",
                )}
              />
              <Trans id="lb_UU4" />
            </SettingsCloudSyncButton>
            <Menu as="div" className="relative">
              <MenuButton
                data-element-id="settings-cloud-sync-menu-button"
                disabled={loading || syncLoading}
                className="antialiased h-9 w-9 rounded-lg justify-center items-center gap-1.5 inline-flex text-center text-sm font-semibold leading-5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 data-[open]:bg-blue-600/75 rounded-s-none aspect-square border-s border-black/40 disabled:border-black/5"
              >
                <ChevronDownIcon className="w-4 h-4" />
              </MenuButton>
              <MenuItems
                data-element-id="settings-cloud-sync-menu"
                anchor="bottom end"
                className="mt-1 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] absolute top-full z-50 w-[200px] rounded-[16px] bg-white shadow-lg focus:outline-none"
              >
                <MenuItem>
                  <SettingsCloudSyncResyncMenuItem onClick={reSyncEverything}>
                    <ShuffleIcon aria-hidden="true" className="w-4 h-4" />
                    <Trans id="Mchxz_" />
                  </SettingsCloudSyncResyncMenuItem>
                </MenuItem>
                <MenuItem>
                  <SettingsCloudSyncClearMenuItem
                    onClick={() => setShowClearAllWarning(true)}
                  >
                    <TrashIcon className="w-4 h-4" />
                    <Trans id="k_1j8x" />
                  </SettingsCloudSyncClearMenuItem>
                </MenuItem>
              </MenuItems>
            </Menu>
          </div>
        </div>
        {syncStats && showSyncStorageStats ? (
          <Column2>
            <div
              className={JoinClassNames(
                cloudUser?.orgID ? "" : "justify-between",
                "flex items-center gap-2",
              )}
            >
              <Row2>
                <span
                  className={JoinClassNames(
                    syncLoading ? "opacity-50" : "",
                    "font-medium text-xs flex items-center gap-1",
                  )}
                >
                  <span>
                    {LocalizedFileSizeFormatter(syncStats.totalUsageBytes)}
                  </span>
                  /
                  <span>
                    {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                      ? _({
                          id: "NIuIk1",
                        })
                      : LocalizedFileSizeFormatter(syncStats.limitUsageBytes)}
                  </span>
                  {syncStats.limitUsageBytes !== Number.MAX_SAFE_INTEGER &&
                  syncStats.limitUsageBytes > 0 ? (
                    <span className="text-slate-500 dark:text-slate-400">
                      (
                      {value.format(
                        syncStats.totalUsageBytes / syncStats.limitUsageBytes,
                      )}
                      )
                    </span>
                  ) : null}
                </span>
              </Row2>
              {syncStats?.isPaid || cloudUser?.orgID ? null : (
                <SettingsCloudSyncAccountSettingsButton
                  onClick={() => {
                    if (onSwitchToAccountSettings) {
                      onSwitchToAccountSettings();
                      setTimeout(() => {
                        let element = document.getElementById(
                          "buy-more-cloud-storage",
                        );
                        if (element) {
                          element.open = true;
                          element.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }
                      }, 500);
                    }
                  }}
                >
                  {"→ "}
                  <Trans id="ENL1AG" />
                </SettingsCloudSyncAccountSettingsButton>
              )}
            </div>
            <RowBetween2>
              {cloudUser?.orgID || !syncStats.storageBreakdown ? null : (
                <StorageBreakdownLimitUsageBytesView
                  storageBreakdown={syncStats.storageBreakdown}
                  limitUsageBytes={syncStats.limitUsageBytes}
                  syncLoading={syncLoading}
                />
              )}
            </RowBetween2>
          </Column2>
        ) : null}
        {syncDetails?.unsyncedChats?.length ||
        (!syncLoading && (syncError || syncDetails?.pendingChangesCount)) ? (
          <Column2>
            {!syncLoading && syncError ? (
              <p className="text-red-500 text-sm">{syncError}</p>
            ) : null}
            {syncDetails.unsyncedChats?.length ? (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-red-200 bg-red-50 p-3 dark:border-red-500/30 dark:bg-red-500/10">
                <WarningTriangleIcon className="w-5 h-5 shrink-0 text-red-500" />
                <div className="flex-1 min-w-[12rem]">
                  <p className="text-sm font-semibold text-red-700 dark:text-red-400">
                    <Trans
                      id="DoTv0a"
                      values={{
                        0: syncDetails.unsyncedChats.length,
                      }}
                    />
                  </p>
                  <p className="text-xs text-red-700/80 dark:text-red-300/80">
                    <Trans id="b2Rfvo" />
                  </p>
                </div>
                <SettingsCloudSyncReviewUnsyncedButton
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("open-unsynced-chats"),
                    );
                  }}
                >
                  <Trans id="5k0NLb" />
                </SettingsCloudSyncReviewUnsyncedButton>
              </div>
            ) : null}
            {!syncLoading && syncError && syncDetails.pendingChangesCount ? (
              <SettingsCloudSyncPendingButton
                onClick={() => {
                  sync();
                }}
              >
                {"⚠️ "}
                {syncDetails.pendingChangesCount} <Trans id="MOzDZS" />
              </SettingsCloudSyncPendingButton>
            ) : null}
          </Column2>
        ) : null}
        {syncDetails.blobUploadStatus?.pending ? (
          <div className="text-orange-500 text-xs text-start flex flex-col gap-2">
            <span>
              <Trans
                id="tf7iKV"
                values={{
                  0: syncDetails.blobUploadStatus.pending,
                  1: syncDetails.blobUploadStatus?.error?.message,
                }}
              />
            </span>
            {syncDetails.blobUploadStatus?.blobLocationDescription ? (
              <span>
                <Trans
                  id="ZCTwEP"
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
        <div className="gap-5 px-4 py-2 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl">
          <p className="pt-2 leading-none text-base font-medium">
            <Trans id="e8D3h2" />
          </p>
          <Column4>
            <div>
              <p className="dark:text-slate-400 text-[10px] text-slate-500 tracking-tight font-medium">
                <Trans id="a8bOgs" />
              </p>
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
                  let _Views = item.icon,
                    value3 =
                      syncStats?.storageBreakdown?.[item.value.toLowerCase()] ||
                      0,
                    storageBreakdown =
                      syncStats?.storageBreakdown && !syncError && value3 > 0;
                  return (
                    <SettingsCloudSyncDataTypeButton
                      data-element-key={item.value}
                      disabled={loading}
                      onClick={() => handleChangeType(item.value)}
                      key={item.value}
                    >
                      <span className="flex items-center gap-2">
                        <span className="bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg">
                          <_Views className="w-3.5 h-3.5" />
                        </span>
                        <span>
                          {i18n._(DATA_TYPE_LABEL_MESSAGES[item.value])}
                        </span>
                      </span>
                      <span
                        className={JoinClassNames(
                          "text-slate-600 dark:text-slate-300 flex items-center gap-2",
                          loading ? "opacity-50" : "",
                        )}
                      >
                        {storageBreakdown ? (
                          <ReactJsxRuntime.Fragment>
                            <span>{LocalizedFileSizeFormatter(value3)}</span>
                            {cloudUser?.orgID ? null : (
                              <span className="text-xs bg-slate-900/10 dark:bg-white/10 rounded-md px-1.5 py-0.5 text-slate-600 dark:text-slate-300">
                                {syncStats.limitUsageBytes > 0
                                  ? value.format(
                                      value3 / syncStats.limitUsageBytes,
                                    )
                                  : value2.format(0)}
                              </span>
                            )}
                          </ReactJsxRuntime.Fragment>
                        ) : null}
                        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                      </span>
                    </SettingsCloudSyncDataTypeButton>
                  );
                })}
              </DividedColumn>
            </div>
            <div>
              <p className="dark:text-slate-400 text-[10px] text-slate-500 tracking-tight font-medium">
                <Trans id="lM3ekR" />
              </p>
              <DividedColumn>
                <SettingsCloudSyncSharedLinksButton
                  onClick={() => setShowSharedLinksManagement(true)}
                >
                  <span className="flex items-center gap-2">
                    <span className="bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg">
                      <ShareIcon className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      <Trans id="4-XAJf" />
                    </span>
                  </span>
                  <span className="text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                  </span>
                </SettingsCloudSyncSharedLinksButton>
                <SettingsCloudSyncRecentlyDeletedButton
                  onClick={() => setShowRecentlyDeleted(true)}
                >
                  <span className="flex items-center gap-2">
                    <span className="bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg">
                      <TrashIcon className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      <Trans id="0TGy7N" />
                    </span>
                  </span>
                  <span className="text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                  </span>
                </SettingsCloudSyncRecentlyDeletedButton>
              </DividedColumn>
            </div>
          </Column4>
        </div>
      ) : null}
    </div>
  );
}
