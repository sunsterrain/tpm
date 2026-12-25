import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { FillSecondaryfillView } from "../../Account.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { LocalizedFileSizeFormatter } from "../../attachments/LocalizedFileSizeFormatter.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SlateBodyParagraph } from "../../components/common/SlateBodyParagraph.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { TrailingMutedText } from "../../components/common/TrailingMutedText.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { MenuItemButton } from "../../components/ui/MenuItemButton.jsx";
export function CloudFilesClearSelectionButton({
  matches,
  length,
  count,
  syncStats,
  x: numberFormat,
  totalCount,
  updateSelectedFiles,
  handleScheduleSync,
  files,
  selectedFiles,
  isBusy,
  id,
  y: pendingFileID,
  handleScheduleSync2,
  handleScheduleSync3,
  p: busyFileID,
  matches2,
  isDeleting,
  setFlag,
}) {
  return (
    <Column
      justify="between"
      gap="4"
      padding="4"
      rounded="xl"
      className="@[600px]:flex-row @[600px]:items-center bg-slate-50 dark:bg-white/5"
    >
      {matches && length > 0 ? null : matches ? (
        <SlateBodyParagraph>
          <Trans
            id="QQv0M7" /* ⚠ Deleted items will be stored for 30 days before being permanently erased */
          />
        </SlateBodyParagraph>
      ) : (
        <Column gap="2">
          <Paragraph className="leading-none" scale="base" weight="medium">
            <Trans id="7FaY4u" /* Usage */ />
          </Paragraph>
          <Row gap="1" className="text-slate-600 dark:text-slate-300">
            <span>{LocalizedFileSizeFormatter(count)}</span>•
            {syncStats?.totalUsageBytes ? (
              <span>
                {numberFormat.format((count / syncStats.totalUsageBytes) * 100)}
                %<Trans id="wWDq1N" /* of total usage */ />
              </span>
            ) : null}
            •
            <span>
              {totalCount}{" "}
              {totalCount === 1
                ? i18n._({
                    id: "_uUlFU" /* item */,
                  })
                : i18n._({
                    id: "hgr8eo" /* items */,
                  })}
            </span>
          </Row>
        </Column>
      )}
      {length > 0 ? (
        <div className="flex @[600px]:flex-row flex-row-reverse @[600px]:me-0 me-auto items-center gap-3">
          <div className="whitespace-nowrap flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <button
              data-element-id="cloud-files-clear-selection-button"
              onClick={() => updateSelectedFiles(false)}
              className="bg-slate-900/10 hover:bg-slate-900/20 transition-all dark:bg-white/10 dark:hover:bg-white/20 active:bg-slate-900/25 dark:active:bg-white/25 rounded-full p-1"
            >
              <CloseIcon className="w-4 h-4 shrink-0" />
            </button>
            <span>
              {length} <Trans id="-6YAwo" /* selected */ />
            </span>
          </div>
          {matches ? (
            <>
              <ConfirmationButton
                data-element-id="cloud-files-bulk-permanent-delete-button"
                onConfirmed={() => {
                  handleScheduleSync(
                    files.filter((item) => selectedFiles[item.id]),
                  );
                }}
                disabled={length === 0 || isBusy || id}
                className="gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative"
                confirmText={() => (
                  <Text
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "HiwCVF" /* This action is not undoable. Click again to confirm. */,
                    })}
                    className="text-white"
                    weight="medium"
                    px="2.5"
                  >
                    <Trans id="Aqw8Kb" /* Sure? */ />
                  </Text>
                )}
              >
                {isBusy && !id && !pendingFileID && length > 0 ? (
                  <TrailingMutedText>
                    <LoadingSpinner />
                  </TrailingMutedText>
                ) : (
                  <TrashIcon className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="AHveU-" /* Delete permanently */ />
                </span>
              </ConfirmationButton>
              <Button
                data-element-id="cloud-files-bulk-restore-button"
                onClick={async () => {
                  const filtered = files.filter(
                    (item) => selectedFiles[item.id],
                  );
                  await handleScheduleSync2(filtered);
                }}
                disabled={length === 0 || isBusy || pendingFileID}
                rounded="lg"
                weight="medium"
                layout="inlineCenter"
                gap="1.5"
                transition="colors"
                scale="sm"
                padding="cozy"
                align="center"
                wrap="nowrap"
                position="relative"
                overflowHidden
                outlineOffset
                className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-green-600/80 active:bg-green-600/75 bg-green-600 text-white focus-visible:outline-green-600"
              >
                {isBusy && !pendingFileID && length > 0 ? (
                  <TrailingMutedText>
                    <LoadingSpinner />
                  </TrailingMutedText>
                ) : (
                  <FillSecondaryfillView className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="yKu_3Y" /* Restore */ />
                </span>
              </Button>
            </>
          ) : (
            <Stack layout="inline" rounded="md" align="stretch">
              <ConfirmationButton
                data-element-id="cloud-files-bulk-delete-button"
                onConfirmed={() => {
                  handleScheduleSync3(
                    files.filter((item) => selectedFiles[item.id]),
                  );
                }}
                disabled={length === 0 || isBusy || busyFileID}
                className={joinClassNames(
                  "gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative",
                  matches2 ? "rounded-e-none" : "",
                )}
                confirmText={() => (
                  <Text
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "GdhD7H" /* Click again to confirm */,
                    })}
                    className="text-white"
                    weight="medium"
                    px="2.5"
                  >
                    <Trans id="Aqw8Kb" /* Sure? */ />
                  </Text>
                )}
              >
                {isBusy && !busyFileID && length > 0 ? (
                  <TrailingMutedText>
                    <LoadingSpinner />
                  </TrailingMutedText>
                ) : (
                  <TrashIcon className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="cnGeoo" /* Delete */ />
                </span>
              </ConfirmationButton>
              {matches2 ? (
                <Menu as="div" className="relative">
                  <MenuButton
                    data-element-id="cloud-files-bulk-actions-menu-button"
                    disabled={isBusy || isDeleting || busyFileID}
                    className="h-full px-2 rounded-lg justify-center items-center inline-flex text-center text-sm font-medium disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-white bg-red-600 focus-visible:outline-red-600 focus-visible:outline-offset-2 rounded-s-none border-s border-black/40 disabled:border-black/5"
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </MenuButton>
                  <MenuItems
                    data-element-id="cloud-files-bulk-actions-menu"
                    anchor="bottom end"
                    className="mt-1 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] absolute top-full z-50 w-[200px] rounded-[16px] bg-white shadow-lg focus:outline-none"
                  >
                    <MenuItem>
                      <MenuItemButton
                        data-element-id="cloud-files-delete-all-menu-item"
                        onClick={() => setFlag(true)}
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
                        <Trans
                          id="YfacLa"
                          /* Delete all ({totalResult}) */ values={{
                            totalResult: totalCount,
                          }}
                        />
                      </MenuItemButton>
                    </MenuItem>
                  </MenuItems>
                </Menu>
              ) : null}
            </Stack>
          )}
        </div>
      ) : null}
    </Column>
  );
}
