import { tooltip } from "../../shared/ui/tooltip.ts";
import { CloudFilesBulkActions } from "./CloudFilesBulkActions.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { UndoArrowIcon } from "../../shared/icons/UndoArrowIcon.tsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { TrailingMutedText } from "./ui/TrailingMutedText.tsx";

import { ChipIconButton } from "./ui/ChipIconButton.tsx";
import { CompactCloseIcon } from "./ui/CompactCloseIcon.tsx";

import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.tsx";
import { MistPanel } from "./ui/MistPanel.tsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.tsx";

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
    <MistPanel className="justify-between @[600px]:flex-row @[600px]:items-center">
      {showsDeletedFiles && selectedFileCount > 0 ? null : showsDeletedFiles ? (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <Trans id="⚠ Deleted items will be stored for 30 days before being permanently erased" />
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          <p className="leading-none text-base font-medium">
            <Trans id="Usage" />
          </p>
          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
            <span>{LocalizedFileSizeFormatter(totalSize)}</span>•
            {syncStats?.totalUsageBytes ? (
              <span>
                {numberFormat.format((totalSize / syncStats.totalUsageBytes) * 100)}
                %<Trans id=" of total usage" />
              </span>
            ) : null}
            •
            <span>
              {totalCount} {totalCount === 1 ? i18n._("item") : i18n._("items")}
            </span>
          </div>
        </div>
      )}
      {selectedFileCount > 0 ? (
        <div className="flex items-center gap-3 me-auto @[600px]:flex-row flex-row-reverse @[600px]:me-0">
          <div className="text-slate-600 dark:text-slate-300 flex items-center gap-2 whitespace-nowrap">
            <ChipIconButton
              data-element-id="cloud-files-clear-selection-button"
              onClick={() => updateSelectedFiles(false)}
            >
              <CompactCloseIcon />
            </ChipIconButton>
            <span>
              {selectedFileCount} <Trans id="selected" />
            </span>
          </div>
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
                className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 inline-flex items-center justify-center px-3 py-2 rounded-lg font-medium gap-1.5 transition-colors text-sm text-center whitespace-nowrap relative overflow-hidden focus-visible:outline-offset-2"
                confirmText={() => (
                  <span
                    {...tooltip(i18n._("This action is not undoable. Click again to confirm."))}
                    className="text-white font-medium px-2.5"
                  >
                    <Trans id="Sure?" />
                  </span>
                )}
              >
                <Trans id="Delete permanently" />
              </ConfirmationButton>
              <DestructiveConfirmButton
                icon={
                  isBusy && !pendingFileID && selectedFileCount > 0 ? (
                    <TrailingMutedText>
                      <LoadingSpinner />
                    </TrailingMutedText>
                  ) : (
                    <UndoArrowIcon className="w-4 h-4 shrink-0" />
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
                className="gap-1.5"
                variant="green"
              >
                <Trans id="Restore" />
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
        </div>
      ) : null}
    </MistPanel>
  );
}
