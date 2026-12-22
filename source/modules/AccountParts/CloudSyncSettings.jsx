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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
import { DividedColumn } from "../components/common/DividedColumn.jsx";
import { DarkIconBadge } from "../components/common/DarkIconBadge.jsx";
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
    <Stack layout="column" gap="5">
      <Stack
        gap="5"
        padding="4"
        className="bg-slate-50 dark:bg-white/5"
        layout="column"
        rounded="xl"
      >
        <div className="flex flex-row sm:items-center sm:justify-between gap-4">
          <Stack layout="column" gap="2">
            <Text as="p" className="leading-none" scale="base" weight="medium">
              <Trans id="moZ0VP" />
            </Text>
            {syncStats ? (
              <Text
                as="p"
                flex
                className="flex-wrap items-center"
                gap="1"
                scale="xs"
                extraClassName="text-slate-600 dark:text-slate-300"
                layout="start"
              >
                <SidebarIconButton className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                <Text hidden className="sm:inline-block">
                  <Trans id="uWx2ZP" />:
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
              </Text>
            ) : (
              <Text
                as="p"
                scale="xs"
                className="text-slate-600 dark:text-slate-300"
                layout="start"
              >
                <Trans id="JtXkID" />
              </Text>
            )}
          </Stack>
          <Stack
            className="ms-auto"
            layout="inline"
            rounded="md"
            align="stretch"
          >
            <Button
              data-element-id="settings-cloud-sync-button"
              onClick={sync}
              disabled={loading || syncLoading}
              variant="solid"
              rounded="lg"
              weight="semibold"
              layout="inlineCenter"
              gap="1.5"
              transition="colors"
              scale="sm"
              padding="narrow"
              align="center"
              truncate
              antialiased
              outlineOffset
              className="h-9 sm:px-3.5 leading-5 rounded-e-none"
            >
              <RefreshIcon
                className={JoinClassNames(
                  syncLoading || loading ? "animate-spin" : "",
                  "w-4 h-4",
                )}
              />
              <Trans id="lb_UU4" />
            </Button>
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
                  <Button
                    data-element-id="settings-cloud-sync-resync-menu-item"
                    onClick={reSyncEverything}
                    menuFocus
                    fullWidth
                    rounded="tenPx"
                    antialiased
                    className="flex-none"
                    scale="sm"
                    layout="row"
                    gap="2"
                    truncate
                    padding="slim"
                    cursor="pointer"
                    extraClassName="hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                  >
                    <ShuffleIcon aria-hidden="true" className="w-4 h-4" />
                    <Trans id="Mchxz_" />
                  </Button>
                </MenuItem>
                <MenuItem>
                  <Button
                    data-element-id="settings-cloud-sync-clear-menu-item"
                    onClick={() => setShowClearAllWarning(true)}
                    variant="menuDanger"
                    menuFocus
                    rounded="tenPx"
                    layout="row"
                    gap="2"
                    fullWidth
                    scale="sm"
                    padding="slim"
                    cursor="pointer"
                    truncate
                    antialiased
                    className="flex-none"
                  >
                    <TrashIcon className="w-4 h-4" />
                    <Trans id="k_1j8x" />
                  </Button>
                </MenuItem>
              </MenuItems>
            </Menu>
          </Stack>
        </div>
        {syncStats && showSyncStorageStats ? (
          <Stack layout="column" gap="2">
            <Stack
              layout="row"
              align="center"
              gap="2"
              className={JoinClassNames(
                cloudUser?.orgID ? "" : "justify-between",
              )}
            >
              <Stack layout="row" align="center" gap="2">
                <Text
                  scale="xs"
                  weight="medium"
                  layout="row"
                  gap="1"
                  className={JoinClassNames(syncLoading ? "opacity-50" : "")}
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
                    <Text tone="soft">
                      (
                      {value.format(
                        syncStats.totalUsageBytes / syncStats.limitUsageBytes,
                      )}
                      )
                    </Text>
                  ) : null}
                </Text>
              </Stack>
              {syncStats?.isPaid || cloudUser?.orgID ? null : (
                <Button
                  data-element-id="settings-cloud-sync-account-settings-button"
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
                  variant="linkHover"
                  weight="semibold"
                  scale="xs"
                >
                  {"→ "}
                  <Trans id="ENL1AG" />
                </Button>
              )}
            </Stack>
            <Stack layout="row" align="center" justify="between" gap="2">
              {cloudUser?.orgID || !syncStats.storageBreakdown ? null : (
                <StorageBreakdownLimitUsageBytesView
                  storageBreakdown={syncStats.storageBreakdown}
                  limitUsageBytes={syncStats.limitUsageBytes}
                  syncLoading={syncLoading}
                />
              )}
            </Stack>
          </Stack>
        ) : null}
        {syncDetails?.unsyncedChats?.length ||
        (!syncLoading && (syncError || syncDetails?.pendingChangesCount)) ? (
          <Stack layout="column" gap="2">
            {!syncLoading && syncError ? (
              <Text as="p" tone="error" scale="sm">
                {syncError}
              </Text>
            ) : null}
            {syncDetails.unsyncedChats?.length ? (
              <Stack
                layout="wrap"
                align="center"
                gapX="3"
                gapY="2"
                rounded="xl"
                bordered
                className="border-red-200 bg-red-50"
                padding="3"
                extraClassName="dark:border-red-500/30 dark:bg-red-500/10"
              >
                <WarningTriangleIcon className="w-5 h-5 shrink-0 text-red-500" />
                <div className="flex-1 min-w-[12rem]">
                  <Text
                    as="p"
                    scale="sm"
                    weight="semibold"
                    className="text-red-700 dark:text-red-400"
                  >
                    <Trans
                      id="DoTv0a"
                      values={{
                        0: syncDetails.unsyncedChats.length,
                      }}
                    />
                  </Text>
                  <p className="text-xs text-red-700/80 dark:text-red-300/80">
                    <Trans id="b2Rfvo" />
                  </p>
                </div>
                <Button
                  data-element-id="settings-cloud-sync-review-unsynced-button"
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("open-unsynced-chats"),
                    );
                  }}
                  rounded="lg"
                  weight="semibold"
                  transition="colors"
                  scale="xs"
                  padding="compact"
                  noShrink
                  outlineOffset
                  ring
                  className="bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 focus-visible:outline-2 focus-visible:outline-red-600"
                >
                  <Trans id="5k0NLb" />
                </Button>
              </Stack>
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
          </Stack>
        ) : null}
        {syncDetails.blobUploadStatus?.pending ? (
          <Stack
            className="text-orange-500"
            textSize="xs"
            textAlign="start"
            layout="column"
            gap="2"
          >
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
          </Stack>
        ) : null}
      </Stack>
      {syncStats ? (
        <Stack
          gap="5"
          px="4"
          py="2"
          className="bg-slate-50 dark:bg-white/5"
          layout="column"
          rounded="xl"
        >
          <Text
            as="p"
            className="pt-2 leading-none"
            scale="base"
            weight="medium"
          >
            <Trans id="e8D3h2" />
          </Text>
          <Stack layout="column" gap="4">
            <div>
              <Text
                as="p"
                tone="soft"
                weight="medium"
                className="text-[10px] tracking-tight"
              >
                <Trans id="a8bOgs" />
              </Text>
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
                    <Button
                      data-element-id="settings-cloud-sync-data-type-button"
                      data-element-key={item.value}
                      disabled={loading}
                      onClick={() => handleChangeType(item.value)}
                      variant="ghost"
                      layout="rowBetween"
                      gap="2"
                      transition="all"
                      padding="slim"
                      className="-mx-2 hover:rounded-lg"
                      key={item.value}
                    >
                      <Text layout="row" gap="2">
                        <DarkIconBadge>
                          <_Views className="w-3.5 h-3.5" />
                        </DarkIconBadge>
                        <span>
                          {i18n._(DATA_TYPE_LABEL_MESSAGES[item.value])}
                        </span>
                      </Text>
                      <Text
                        layout="row"
                        gap="2"
                        className={JoinClassNames(
                          "text-slate-600 dark:text-slate-300",
                          loading ? "opacity-50" : "",
                        )}
                      >
                        {storageBreakdown ? (
                          <ReactJsxRuntime.Fragment>
                            <span>{LocalizedFileSizeFormatter(value3)}</span>
                            {cloudUser?.orgID ? null : (
                              <Text
                                scale="xs"
                                className="bg-slate-900/10 dark:bg-white/10"
                                rounded="md"
                                px="1.5"
                                py="0.5"
                                extraClassName="text-slate-600 dark:text-slate-300"
                              >
                                {syncStats.limitUsageBytes > 0
                                  ? value.format(
                                      value3 / syncStats.limitUsageBytes,
                                    )
                                  : value2.format(0)}
                              </Text>
                            )}
                          </ReactJsxRuntime.Fragment>
                        ) : null}
                        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                      </Text>
                    </Button>
                  );
                })}
              </DividedColumn>
            </div>
            <div>
              <Text
                as="p"
                tone="soft"
                weight="medium"
                className="text-[10px] tracking-tight"
              >
                <Trans id="lM3ekR" />
              </Text>
              <DividedColumn>
                <Button
                  data-element-id="settings-cloud-sync-shared-links-button"
                  onClick={() => setShowSharedLinksManagement(true)}
                  variant="ghost"
                  layout="rowBetween"
                  gap="2"
                  transition="all"
                  padding="slim"
                  className="-mx-2 hover:rounded-lg"
                >
                  <Text layout="row" gap="2">
                    <DarkIconBadge>
                      <ShareIcon className="w-3.5 h-3.5" />
                    </DarkIconBadge>
                    <span>
                      <Trans id="4-XAJf" />
                    </span>
                  </Text>
                  <Text
                    className="text-slate-600 dark:text-slate-300"
                    layout="row"
                    gap="2"
                  >
                    <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                  </Text>
                </Button>
                <Button
                  data-element-id="settings-cloud-sync-recently-deleted-button"
                  onClick={() => setShowRecentlyDeleted(true)}
                  variant="ghost"
                  layout="rowBetween"
                  gap="2"
                  transition="all"
                  padding="slim"
                  className="-mx-2 hover:rounded-lg"
                >
                  <Text layout="row" gap="2">
                    <DarkIconBadge>
                      <TrashIcon className="w-3.5 h-3.5" />
                    </DarkIconBadge>
                    <span>
                      <Trans id="0TGy7N" />
                    </span>
                  </Text>
                  <Text
                    className="text-slate-600 dark:text-slate-300"
                    layout="row"
                    gap="2"
                  >
                    <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                  </Text>
                </Button>
              </DividedColumn>
            </div>
          </Stack>
        </Stack>
      ) : null}
    </Stack>
  );
}
