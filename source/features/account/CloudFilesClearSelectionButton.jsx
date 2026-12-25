import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { UndoArrowIcon } from "./AccountIconsAndCards.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { MenuItem } from "@headlessui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SlateBodyParagraph } from "../../shared/ui/common/SlateBodyParagraph.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { TrailingMutedText } from "../../shared/ui/common/TrailingMutedText.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { AnchoredMenuPanel } from "../../shared/ui/menus/AnchoredMenuPanel.jsx";
import { ChipIconButton } from "../../shared/ui/buttons/ChipIconButton.jsx";
import { CompactCloseIcon } from "../../shared/ui/icons/CompactCloseIcon.jsx";
import { DangerMenuItem } from "../../shared/ui/buttons/DangerMenuItem.jsx";
import { DestructiveConfirmButton } from "../../shared/ui/buttons/DestructiveConfirmButton.jsx";
import { MistPanel } from "../../shared/ui/layout/MistPanel.jsx";
import { SmallTrashIcon } from "../../shared/ui/icons/SmallTrashIcon.jsx";
import {
  CloudFilesBulkActionsMenu,
  SelectionCount,
  SelectionToolbar,
} from "./CloudFilesClearSelectionButtonElements.jsx";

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
  deleteCloudFiles,
  handleScheduleSync3,
  p: busyFileID,
  isDeletingEveryFile,
  isDeleting,
  setIsDeleteDialogOpen,
}) {
  return (
    <MistPanel
      justify="between"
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
        <SelectionToolbar>
          <SelectionCount>
            <ChipIconButton
              data-element-id="cloud-files-clear-selection-button"
              onClick={() => updateSelectedFiles(false)}
            >
              <CompactCloseIcon />
            </ChipIconButton>
            <span>
              {length} <Trans id="-6YAwo" /* selected */ />
            </span>
          </SelectionCount>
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
                  <SmallTrashIcon />
                )}
                <span>
                  <Trans id="AHveU-" /* Delete permanently */ />
                </span>
              </ConfirmationButton>
              <DestructiveConfirmButton
                data-element-id="cloud-files-bulk-restore-button"
                onClick={async () => {
                  const filtered = files.filter(
                    (item) => selectedFiles[item.id],
                  );
                  await deleteCloudFiles(filtered);
                }}
                disabled={length === 0 || isBusy || pendingFileID}
                gap="1.5"
                variant="green"
              >
                {isBusy && !pendingFileID && length > 0 ? (
                  <TrailingMutedText>
                    <LoadingSpinner />
                  </TrailingMutedText>
                ) : (
                  <UndoArrowIcon className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="yKu_3Y" /* Restore */ />
                </span>
              </DestructiveConfirmButton>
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
                joined={isDeletingEveryFile ? "start" : undefined}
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
                  <SmallTrashIcon />
                )}
                <span>
                  <Trans id="cnGeoo" /* Delete */ />
                </span>
              </ConfirmationButton>
              {isDeletingEveryFile ? (
                <Dropdown position="relative">
                  <CloudFilesBulkActionsMenu
                    data-element-id="cloud-files-bulk-actions-menu-button"
                    disabled={isBusy || isDeleting || busyFileID}
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </CloudFilesBulkActionsMenu>
                  <AnchoredMenuPanel
                    data-element-id="cloud-files-bulk-actions-menu"
                    anchor="bottom end"
                    width="200"
                  >
                    <MenuItem>
                      <DangerMenuItem
                        data-element-id="cloud-files-delete-all-menu-item"
                        onClick={() => setIsDeleteDialogOpen(true)}
                      >
                        <TrashIcon className="w-4 h-4" />
                        <Trans
                          id="YfacLa"
                          /* Delete all ({totalResult}) */ values={{
                            totalResult: totalCount,
                          }}
                        />
                      </DangerMenuItem>
                    </MenuItem>
                  </AnchoredMenuPanel>
                </Dropdown>
              ) : null}
            </Stack>
          )}
        </SelectionToolbar>
      ) : null}
    </MistPanel>
  );
}
