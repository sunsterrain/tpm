import { CloudFilesBulkActions } from "./CloudFilesBulkActions.jsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { UndoArrowIcon } from "../../shared/icons/UndoArrowIcon.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { TrailingMutedText } from "./ui/TrailingMutedText.jsx";

import { ChipIconButton } from "./ui/ChipIconButton.jsx";
import { CompactCloseIcon } from "./ui/CompactCloseIcon.jsx";

import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.jsx";
import { MistPanel } from "./ui/MistPanel.jsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.jsx";
import { SelectionCount, SelectionToolbar } from "./CloudFilesToolbarElements.jsx";

export function CloudFilesToolbar({
  showsDeletedFiles,
  selectedFileCount,
  count,
  syncStats,
  numberFormat,
  totalCount,
  updateSelectedFiles,
  handleScheduleSync,
  files,
  selectedFiles,
  isBusy,
  deletingItemID,
  pendingFileID,
  deleteCloudFiles,
  handleDownloadFiles,
  deletingFileID,
  isDeletingEveryFile,
  isDeleting,
  setIsDeleteDialogOpen,
}) {
  return (
    <MistPanel justify="between" className="@[600px]:flex-row @[600px]:items-center">
      {showsDeletedFiles && selectedFileCount > 0 ? null : showsDeletedFiles ? (
        <Text as="p" scale="sm" tone="bodyLight">
          <Trans
            id="QQv0M7" /* ⚠ Deleted items will be stored for 30 days before being permanently erased */
          />
        </Text>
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
      {selectedFileCount > 0 ? (
        <SelectionToolbar>
          <SelectionCount>
            <ChipIconButton
              data-element-id="cloud-files-clear-selection-button"
              onClick={() => updateSelectedFiles(false)}
            >
              <CompactCloseIcon />
            </ChipIconButton>
            <span>
              {selectedFileCount} <Trans id="-6YAwo" /* selected */ />
            </span>
          </SelectionCount>
          {showsDeletedFiles ? (
            <>
              <ConfirmationButton
                data-element-id="cloud-files-bulk-permanent-delete-button"
                onConfirmed={() => {
                  handleScheduleSync(files.filter((item) => selectedFiles[item.id]));
                }}
                disabled={selectedFileCount === 0 || isBusy || deletingItemID}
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
                {isBusy && !deletingItemID && !pendingFileID && selectedFileCount > 0 ? (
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
                  const matchingFiles = files.filter((item) => selectedFiles[item.id]);
                  await deleteCloudFiles(matchingFiles);
                }}
                disabled={selectedFileCount === 0 || isBusy || pendingFileID}
                gap="1.5"
                variant="green"
              >
                {isBusy && !pendingFileID && selectedFileCount > 0 ? (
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
            <CloudFilesBulkActions
              handleDownloadFiles={handleDownloadFiles}
              files={files}
              selectedFiles={selectedFiles}
              selectedFileCount={selectedFileCount}
              isBusy={isBusy}
              deletingFileID={deletingFileID}
              isDeletingEveryFile={isDeletingEveryFile}
              isDeleting={isDeleting}
              setIsDeleteDialogOpen={setIsDeleteDialogOpen}
              totalCount={totalCount}
            />
          )}
        </SelectionToolbar>
      ) : null}
    </MistPanel>
  );
}
