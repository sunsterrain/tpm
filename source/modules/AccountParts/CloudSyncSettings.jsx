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
  let { i18n, _: P } = useLingui(),
    B = resolveI18nLocale(i18n),
    H = new Intl.NumberFormat(i18n.locale, {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }),
    M = new Intl.NumberFormat(i18n.locale, {
      style: "percent",
    }),
    { sync, reSyncEverything, syncError, syncDetails, syncLoading, syncStats } =
      useSession();
  return (
    <div className="flex flex-col gap-5">
      <div className="gap-5 p-4 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl">
        <div className="flex flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col gap-2">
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
                    {new Date(syncStats.lastSyncAt).toLocaleString(B)}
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
          </div>
          <div className="ms-auto inline-flex rounded-md items-stretch">
            <button
              data-element-id="settings-cloud-sync-button"
              onClick={sync}
              disabled={loading || syncLoading}
              className="antialiased h-9 px-3 sm:px-3.5 rounded-lg justify-center items-center gap-1.5 inline-flex text-center text-sm font-semibold leading-5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 rounded-e-none  truncate"
            >
              <RefreshIcon
                className={JoinClassNames(
                  syncLoading || loading ? "animate-spin" : "",
                  "w-4 h-4",
                )}
              />
              <Trans id="lb_UU4" />
            </button>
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
                  <button
                    data-element-id="settings-cloud-sync-resync-menu-item"
                    onClick={reSyncEverything}
                    className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                  >
                    <ShuffleIcon aria-hidden="true" className="w-4 h-4" />
                    <Trans id="Mchxz_" />
                  </button>
                </MenuItem>
                <MenuItem>
                  <button
                    data-element-id="settings-cloud-sync-clear-menu-item"
                    onClick={() => setShowClearAllWarning(true)}
                    className="text-red-600 dark:text-red-400 data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                  >
                    <TrashIcon className="w-4 h-4" />
                    <Trans id="k_1j8x" />
                  </button>
                </MenuItem>
              </MenuItems>
            </Menu>
          </div>
        </div>
        {syncStats && showSyncStorageStats ? (
          <div className="flex flex-col gap-2">
            <div
              className={JoinClassNames(
                cloudUser?.orgID ? "" : "justify-between",
                "flex items-center gap-2",
              )}
            >
              <div className="flex items-center gap-2">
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
                      ? P({
                          id: "NIuIk1",
                        })
                      : LocalizedFileSizeFormatter(syncStats.limitUsageBytes)}
                  </span>
                  {syncStats.limitUsageBytes !== Number.MAX_SAFE_INTEGER &&
                  syncStats.limitUsageBytes > 0 ? (
                    <span className="text-slate-500 dark:text-slate-400">
                      (
                      {H.format(
                        syncStats.totalUsageBytes / syncStats.limitUsageBytes,
                      )}
                      )
                    </span>
                  ) : null}
                </span>
              </div>
              {syncStats?.isPaid || cloudUser?.orgID ? null : (
                <button
                  data-element-id="settings-cloud-sync-account-settings-button"
                  onClick={() => {
                    if (onSwitchToAccountSettings) {
                      onSwitchToAccountSettings();
                      setTimeout(() => {
                        let e = document.getElementById(
                          "buy-more-cloud-storage",
                        );
                        if (e) {
                          e.open = true;
                          e.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }
                      }, 500);
                    }
                  }}
                  className="text-blue-600 dark:text-blue-400 text-xs font-semibold hover:text-blue-700"
                >
                  {"→ "}
                  <Trans id="ENL1AG" />
                </button>
              )}
            </div>
            <div className="flex items-center justify-between gap-2">
              {cloudUser?.orgID || !syncStats.storageBreakdown ? null : (
                <StorageBreakdownLimitUsageBytesView
                  storageBreakdown={syncStats.storageBreakdown}
                  limitUsageBytes={syncStats.limitUsageBytes}
                  syncLoading={syncLoading}
                />
              )}
            </div>
          </div>
        ) : null}
        {syncDetails?.unsyncedChats?.length ||
        (!syncLoading && (syncError || syncDetails?.pendingChangesCount)) ? (
          <div className="flex flex-col gap-2">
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
                <button
                  data-element-id="settings-cloud-sync-review-unsynced-button"
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("open-unsynced-chats"),
                    );
                  }}
                  className="shrink-0 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600/80 active:bg-red-600/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 transition-colors"
                >
                  <Trans id="5k0NLb" />
                </button>
              </div>
            ) : null}
            {!syncLoading && syncError && syncDetails.pendingChangesCount ? (
              <button
                data-element-id="settings-cloud-sync-pending-button"
                onClick={() => {
                  sync();
                }}
                className="text-orange-600 dark:text-orange-500 text-xs hover:underline focus-visible:outline-orange-600 focus-visible:outline-offset-2 w-fit"
              >
                {"⚠️ "}
                {syncDetails.pendingChangesCount} <Trans id="MOzDZS" />
              </button>
            ) : null}
          </div>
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
          <div className="flex flex-col gap-4">
            <div>
              <p className="dark:text-slate-400 text-[10px] text-slate-500 tracking-tight font-medium">
                <Trans id="a8bOgs" />
              </p>
              <div className="flex flex-col divide-y divide-slate-900/5 dark:divide-white/5">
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
                ].map((e) => {
                  let _Views = e.icon,
                    l =
                      syncStats?.storageBreakdown?.[e.value.toLowerCase()] || 0,
                    r = syncStats?.storageBreakdown && !syncError && l > 0;
                  return (
                    <button
                      data-element-id="settings-cloud-sync-data-type-button"
                      data-element-key={e.value}
                      disabled={loading}
                      onClick={() => handleChangeType(e.value)}
                      className="hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 flex items-center justify-between gap-2 py-2 px-2 -mx-2 hover:rounded-lg transition-all"
                      key={e.value}
                    >
                      <span className="flex items-center gap-2">
                        <span className="bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg">
                          <_Views className="w-3.5 h-3.5" />
                        </span>
                        <span>{i18n._(DATA_TYPE_LABEL_MESSAGES[e.value])}</span>
                      </span>
                      <span
                        className={JoinClassNames(
                          "text-slate-600 dark:text-slate-300 flex items-center gap-2",
                          loading ? "opacity-50" : "",
                        )}
                      >
                        {r ? (
                          <ReactJsxRuntime.Fragment>
                            <span>{LocalizedFileSizeFormatter(l)}</span>
                            {cloudUser?.orgID ? null : (
                              <span className="text-xs bg-slate-900/10 dark:bg-white/10 rounded-md px-1.5 py-0.5 text-slate-600 dark:text-slate-300">
                                {syncStats.limitUsageBytes > 0
                                  ? H.format(l / syncStats.limitUsageBytes)
                                  : M.format(0)}
                              </span>
                            )}
                          </ReactJsxRuntime.Fragment>
                        ) : null}
                        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="dark:text-slate-400 text-[10px] text-slate-500 tracking-tight font-medium">
                <Trans id="lM3ekR" />
              </p>
              <div className="flex flex-col divide-y divide-slate-900/5 dark:divide-white/5">
                <button
                  data-element-id="settings-cloud-sync-shared-links-button"
                  onClick={() => setShowSharedLinksManagement(true)}
                  className="hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 flex items-center justify-between gap-2 py-2 px-2 -mx-2 hover:rounded-lg transition-all"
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
                </button>
                <button
                  data-element-id="settings-cloud-sync-recently-deleted-button"
                  onClick={() => setShowRecentlyDeleted(true)}
                  className="hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 flex items-center justify-between gap-2 py-2 px-2 -mx-2 hover:rounded-lg transition-all"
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
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
