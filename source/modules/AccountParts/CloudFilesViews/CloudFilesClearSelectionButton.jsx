import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { FillSecondaryfillView } from "../../Account.jsx";
import "../../ChatUtilities.jsx";
import { LocalizedFileSizeFormatter } from "../../attachments/LocalizedFileSizeFormatter.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { MenuItem } from "@headlessui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SlateBodyParagraph } from "../../components/common/SlateBodyParagraph.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { TrailingMutedText } from "../../components/common/TrailingMutedText.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { MenuItemButton } from "../../components/ui/MenuItemButton.jsx";
import { Dropdown } from "../../components/ui/Dropdown.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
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
      fill="mist"
      className="@[600px]:flex-row @[600px]:items-center"
    >
      {matches && length > 0 ? null : matches ? (
        <SlateBodyParagraph>
          <Trans
            id="QQv0M7" /* ⚠ Deleted items will be stored for 30 days before being permanently erased */
          />
        </SlateBodyParagraph>
      ) : (
        <Column gap="2">
          <Paragraph leading="none" scale="base" weight="medium">
            <Trans id="7FaY4u" /* Usage */ />
          </Paragraph>
          <Row gap="1" tone="bodyLight">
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
        <Stack
          layout="row"
          align="center"
          gap="3"
          me="auto"
          className="@[600px]:flex-row flex-row-reverse @[600px]:me-0"
        >
          <Stack tone="bodyLight" layout="row" align="center" gap="2" nowrap>
            <Button
              data-element-id="cloud-files-clear-selection-button"
              onClick={() => updateSelectedFiles(false)}
              variant="chip"
              rounded="full"
              transition="all"
              padding="icon"
            >
              <CloseIcon className="w-4 h-4 shrink-0" />
            </Button>
            <span>
              {length} <Trans id="-6YAwo" /* selected */ />
            </span>
          </Stack>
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
                variant="red"
                greyWhenDisabled="light"
                layout="inlineCenter"
                padding="cozy"
                rounded="lg"
                weight="medium"
                gap="1.5"
                transition="colors"
                scale="sm"
                align="center"
                wrap="nowrap"
                position="relative"
                overflowHidden
                outlineOffset
                confirmText={() => (
                  <Text
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "HiwCVF" /* This action is not undoable. Click again to confirm. */,
                    })}
                    tone="white"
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
                variant="green"
                greyWhenDisabled="light"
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
                variant="red"
                greyWhenDisabled="light"
                layout="inlineCenter"
                padding="cozy"
                rounded="lg"
                weight="medium"
                gap="1.5"
                transition="colors"
                scale="sm"
                align="center"
                wrap="nowrap"
                position="relative"
                overflowHidden
                outlineOffset
                joined={matches2 ? "start" : undefined}
                confirmText={() => (
                  <Text
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "GdhD7H" /* Click again to confirm */,
                    })}
                    tone="white"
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
                <Dropdown position="relative">
                  <MenuTrigger
                    data-element-id="cloud-files-bulk-actions-menu-button"
                    disabled={isBusy || isDeleting || busyFileID}
                    variant="red"
                    greyWhenDisabled="light"
                    layout="inlineCenter"
                    rounded="lg"
                    weight="medium"
                    transition="colors"
                    scale="sm"
                    padding="chip"
                    align="center"
                    outlineOffset
                    joined="end"
                    fullHeight
                    sideLine="start"
                    className="border-black/40 disabled:border-black/5"
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </MenuTrigger>
                  <MenuPanel
                    data-element-id="cloud-files-bulk-actions-menu"
                    anchor="bottom end"
                    surface="popup"
                    placement="below"
                    rounded="panel"
                    padding="2"
                    anchorGap="4"
                    offset="1"
                    layer="50"
                    width="200"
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
                        fixedSize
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
                  </MenuPanel>
                </Dropdown>
              ) : null}
            </Stack>
          )}
        </Stack>
      ) : null}
    </Column>
  );
}
