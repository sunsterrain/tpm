import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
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
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ErrorMessage } from "../components/ui/ErrorMessage.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { MenuItemButton } from "../components/ui/MenuItemButton.jsx";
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
      <Column
        gap="5"
        padding="4"
        className="bg-slate-50 dark:bg-white/5"
        rounded="xl"
      >
        <div className="flex flex-row sm:items-center sm:justify-between gap-4">
          <Column gap="2">
            <Paragraph className="leading-none" scale="base" weight="medium">
              <Trans id="moZ0VP" /* Sync Status */ />
            </Paragraph>
            {syncStats ? (
              <Paragraph
                flex
                className="flex-wrap items-center"
                gap="1"
                scale="xs"
                extraClassName="text-slate-600 dark:text-slate-300"
                layout="start"
              >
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
              </Paragraph>
            ) : (
              <Paragraph
                scale="xs"
                className="text-slate-600 dark:text-slate-300"
                layout="start"
              >
                <Trans id="JtXkID" /* Last sync: Never */ />
              </Paragraph>
            )}
          </Column>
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
                className={joinClassNames(
                  syncLoading || loading ? "animate-spin" : "",
                  "w-4 h-4",
                )}
              />
              <Trans id="lb_UU4" /* Sync now */ />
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
                    <Trans id="Mchxz_" /* Resync everything */ />
                  </Button>
                </MenuItem>
                <MenuItem>
                  <MenuItemButton
                    data-element-id="settings-cloud-sync-clear-menu-item"
                    onClick={() => setShowClearAllWarning(true)}
                    variant="menuDanger"
                    menuFocus
                    rounded="tenPx"
                    layout="row"
                    gap="2"
                    scale="sm"
                    padding="slim"
                    cursor="pointer"
                    truncate
                    antialiased
                    className="flex-none"
                  >
                    <TrashIcon className="w-4 h-4" />
                    <Trans id="k_1j8x" /* Clear all storage */ />
                  </MenuItemButton>
                </MenuItem>
              </MenuItems>
            </Menu>
          </Stack>
        </div>
        {syncStats && showSyncStorageStats ? (
          <Column gap="2">
            <Row
              gap="2"
              className={joinClassNames(
                cloudUser?.orgID ? "" : "justify-between",
              )}
            >
              <Row gap="2">
                <InlineRow
                  scale="xs"
                  weight="medium"
                  gap="1"
                  className={joinClassNames(syncLoading ? "opacity-50" : "")}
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
                        const element = document.getElementById(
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
              <WrappingRow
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
                  <Paragraph
                    scale="sm"
                    weight="semibold"
                    className="text-red-700 dark:text-red-400"
                  >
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
                  <Trans id="5k0NLb" /* Review */ />
                </Button>
              </WrappingRow>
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
                {syncDetails.pendingChangesCount}{" "}
                <Trans
                  id="MOzDZS" /* pending changes(s) are not synced yet. Click to sync. */
                />
              </button>
            ) : null}
          </Column>
        ) : null}
        {syncDetails.blobUploadStatus?.pending ? (
          <Column
            className="text-orange-500"
            textSize="xs"
            textAlign="start"
            gap="2"
          >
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
          </Column>
        ) : null}
      </Column>
      {syncStats ? (
        <Column
          gap="5"
          px="4"
          py="2"
          className="bg-slate-50 dark:bg-white/5"
          rounded="xl"
        >
          <Paragraph className="pt-2 leading-none" scale="base" weight="medium">
            <Trans id="e8D3h2" /* Stored Data */ />
          </Paragraph>
          <Column gap="4">
            <div>
              <Paragraph
                tone="soft"
                weight="medium"
                className="text-[10px] tracking-tight"
              >
                <Trans id="a8bOgs" /* CLOUD DATA */ />
              </Paragraph>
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
                        className={joinClassNames(
                          "text-slate-600 dark:text-slate-300",
                          loading ? "opacity-50" : "",
                        )}
                      >
                        {storageBreakdown ? (
                          <>
                            <span>
                              {LocalizedFileSizeFormatter(limitUsageBytes)}
                            </span>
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
                                  ? numberFormat.format(
                                      limitUsageBytes /
                                        syncStats.limitUsageBytes,
                                    )
                                  : numberFormat2.format(0)}
                              </Text>
                            )}
                          </>
                        ) : null}
                        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                      </InlineRow>
                    </Button>
                  );
                })}
              </DividedColumn>
            </div>
            <div>
              <Paragraph
                tone="soft"
                weight="medium"
                className="text-[10px] tracking-tight"
              >
                <Trans id="lM3ekR" /* OTHERS */ />
              </Paragraph>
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
                  <InlineRow gap="2">
                    <DarkIconBadge>
                      <ShareIcon className="w-3.5 h-3.5" />
                    </DarkIconBadge>
                    <span>
                      <Trans id="4-XAJf" /* Shared Links */ />
                    </span>
                  </InlineRow>
                  <InlineRow
                    className="text-slate-600 dark:text-slate-300"
                    gap="2"
                  >
                    <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                  </InlineRow>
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
                  <InlineRow gap="2">
                    <DarkIconBadge>
                      <TrashIcon className="w-3.5 h-3.5" />
                    </DarkIconBadge>
                    <span>
                      <Trans id="0TGy7N" /* Recently Deleted */ />
                    </span>
                  </InlineRow>
                  <InlineRow
                    className="text-slate-600 dark:text-slate-300"
                    gap="2"
                  >
                    <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                  </InlineRow>
                </Button>
              </DividedColumn>
            </div>
          </Column>
        </Column>
      ) : null}
    </Column>
  );
}
