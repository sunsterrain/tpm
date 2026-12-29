import { tooltip } from "../../shared/ui/tooltip.ts";
import { CloudFilesBulkActions } from "./CloudFilesBulkActions.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { UndoArrowIcon } from "../../shared/icons/UndoArrowIcon.tsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { TrailingMutedText } from "./ui/TrailingMutedText.tsx";

import { ChipIconButton } from "./ui/ChipIconButton.tsx";
import { CompactCloseIcon } from "./ui/CompactCloseIcon.tsx";

import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.tsx";
import { MistPanel } from "./ui/MistPanel.tsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.tsx";
import { SelectionCount, SelectionToolbar } from "./CloudFilesToolbarElements.tsx";
import type { SyncStats } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface CloudFilesToolbarProps {
  showsDeletedFiles: boolean;
  selectedFileCount: number;
  totalSize: number;
  syncStats: SyncStats | null;
  numberFormat: Intl.NumberFormat;
  totalCount: number;
  updateSelectedFiles: (isSelected: boolean) => void;
  permanentlyDeleteFiles: (files: File[]) => void;
  files: any[];
  selectedFiles: Record<string, any>;
  isBusy: boolean;
  deletingItemID: string | null;
  pendingFileID: string | null;
  restoreFiles: (files: File[]) => void;
  deleteFiles: (files: File[]) => void;
  deletingFileID: string | null;
  isDeletingEveryFile: boolean;
  isDeleting: boolean;
  setIsDeleteDialogOpen: Dispatch<SetStateAction<boolean>>;
}

export function CloudFilesToolbar({
  showsDeletedFiles,
  selectedFileCount,
  totalSize,
  syncStats,
  numberFormat,
  totalCount,
  updateSelectedFiles,
  permanentlyDeleteFiles,
  files,
  selectedFiles,
  isBusy,
  deletingItemID,
  pendingFileID,
  restoreFiles,
  deleteFiles,
  deletingFileID,
  isDeletingEveryFile,
  isDeleting,
  setIsDeleteDialogOpen,
}: CloudFilesToolbarProps) {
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
            <span>{LocalizedFileSizeFormatter(totalSize)}</span>•
            {syncStats?.totalUsageBytes ? (
              <span>
                {numberFormat.format((totalSize / syncStats.totalUsageBytes) * 100)}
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
                icon={
                  isBusy && !deletingItemID && !pendingFileID && selectedFileCount > 0 ? (
                    <TrailingMutedText>
                      <LoadingSpinner />
                    </TrailingMutedText>
                  ) : (
                    <SmallTrashIcon />
                  )
                }
                data-element-id="cloud-files-bulk-permanent-delete-button"
                onConfirmed={() => {
                  permanentlyDeleteFiles(files.filter((item) => selectedFiles[item.id]));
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
                    {...tooltip(
                      i18n._({
                        id: "HiwCVF" /* This action is not undoable. Click again to confirm. */,
                      }),
                    )}
                    tone="white"
                    weight="medium"
                    px="2.5"
                  >
                    <Trans id="Aqw8Kb" /* Sure? */ />
                  </Text>
                )}
              >
                <Trans id="AHveU-" /* Delete permanently */ />
              </ConfirmationButton>
              <DestructiveConfirmButton
                icon={
                  isBusy && !pendingFileID && selectedFileCount > 0 ? (
                    <TrailingMutedText>
                      <LoadingSpinner />
                    </TrailingMutedText>
                  ) : (
                    <UndoArrowIcon size="4" noShrink />
                  )
                }
                data-element-id="cloud-files-bulk-restore-button"
                onClick={async () => {
                  const matchingFiles = files.filter((item) => selectedFiles[item.id]);
                  await restoreFiles(matchingFiles);
                }}
                disabled={
                  selectedFileCount === 0 || isBusy || (pendingFileID as unknown as boolean)
                }
                gap="1.5"
                variant="green"
              >
                <Trans id="yKu_3Y" /* Restore */ />
              </DestructiveConfirmButton>
            </>
          ) : (
            <CloudFilesBulkActions
              deleteFiles={deleteFiles}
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
