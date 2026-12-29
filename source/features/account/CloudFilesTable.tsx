import { SelectableTableRow } from "./ui/SelectableTableRow.tsx";
import { CloudFilesTableHeader } from "./CloudFilesTableHeader.tsx";
import { CloudFileDetailsCell } from "./CloudFileDetailsCell.tsx";
import { CloudFileRowActions } from "./CloudFileRowActions.tsx";
import { CloudFilesPagination } from "./CloudFilesPagination.tsx";

import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";

import { Trans } from "@lingui/react";

import { DividedTable } from "../../shared/ui/common/DividedTable.tsx";

import { DividedTableBody } from "./ui/DividedTableBody.tsx";
import { RelativePaddedCell } from "../../shared/ui/common/RelativePaddedCell.tsx";

import { MutedTableCell } from "./ui/MutedTableCell.tsx";

import { CheckboxField } from "../../shared/ui/fields/CheckboxField.tsx";
import { FileTableCell } from "../../shared/ui/common/FileTableCell.tsx";
import { LoadingOverlay } from "../../shared/ui/layout/LoadingOverlay.tsx";

interface CloudFilesTableProps {
  isBusy: boolean;
  selectedFileCount: number;
  files: any[];
  updateSelectedFiles: (isSelected: boolean) => void;
  dataType: string;
  changeSort: (sortBy: string) => void;
  sort: { sortBy: string; order: string };
  showsDeletedFiles: boolean;
  selectedFiles: Record<string, any>;
  toggleSelectedFile: (fileID: string) => void;
  deletingItemID: string | null;
  setDeletingItemID: (id: null) => void;
  permanentlyDeleteFiles: (files: File[]) => void;
  pendingFileID: string | null;
  setPendingFileID: (id: null) => void;
  restoreFiles: (files: File[]) => void;
  deletingFileID: string | null;
  setDeletingFileID: (id: null) => void;
  deleteFiles: (files: File[]) => void;
  pageIndex: number;
  totalCount: number;
  changePage: (page: number) => void;
  pageCount: number;
}

export function CloudFilesTable({
  isBusy,
  selectedFileCount,
  files,
  updateSelectedFiles,
  dataType,
  changeSort,
  sort,
  showsDeletedFiles,
  selectedFiles,
  toggleSelectedFile,
  deletingItemID,
  setDeletingItemID,
  permanentlyDeleteFiles,
  pendingFileID,
  setPendingFileID,
  restoreFiles,
  deletingFileID,
  setDeletingFileID,
  deleteFiles,
  pageIndex,
  totalCount,
  changePage,
  pageCount,
}: CloudFilesTableProps) {
  return (
    <div>
      <div className="overflow-auto">
        <DividedTable>
          <CloudFilesTableHeader
            isBusy={isBusy}
            selectedFileCount={selectedFileCount}
            files={files}
            updateSelectedFiles={updateSelectedFiles}
            dataType={dataType}
            changeSort={changeSort}
            sort={sort}
            showsDeletedFiles={showsDeletedFiles}
          />
          <DividedTableBody data-element-id="cloud-files-list">
            {files.map((item) => (
              <SelectableTableRow
                data-element-id="cloud-files-item"
                data-element-key={item.id}
                selected={selectedFiles[item.id]}
                onClick={() => toggleSelectedFile(item.id)}
                key={item.id}
              >
                <RelativePaddedCell>
                  <CheckboxField
                    data-element-id="cloud-files-select-checkbox"
                    disabled={isBusy}
                    type="checkbox"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 disabled:opacity-50"
                    checked={selectedFiles[item.id]}
                    onChange={(event) => {
                      event.stopPropagation();
                      toggleSelectedFile(item.id);
                    }}
                  />
                </RelativePaddedCell>
                <CloudFileDetailsCell dataType={dataType} item={item} />
                <MutedTableCell>
                  <span>{LocalizedFileSizeFormatter(item.size)}</span>
                </MutedTableCell>
                <MutedTableCell>
                  {showsDeletedFiles
                    ? new Date(item.deletedAt).toLocaleString()
                    : new Date(item.syncedAt).toLocaleString()}
                </MutedTableCell>
                {showsDeletedFiles ? (
                  <CloudFileRowActions
                    deletingItemID={deletingItemID}
                    item={item}
                    isBusy={isBusy}
                    setDeletingItemID={setDeletingItemID}
                    permanentlyDeleteFiles={permanentlyDeleteFiles}
                    pendingFileID={pendingFileID}
                    setPendingFileID={setPendingFileID}
                    restoreFiles={restoreFiles}
                  />
                ) : (
                  <FileTableCell className="min-w-[80px]">
                    <div className="flex items-center justify-end">
                      <div className="relative">
                        {deletingFileID === item.id && (
                          <LoadingOverlay>
                            <LoadingSpinner />
                          </LoadingOverlay>
                        )}
                        <ConfirmationButton
                          data-element-id="cloud-files-delete-button"
                          variant="linkStrong"
                          className={`text-red-600 dark:text-red-400 ${deletingFileID === item.id ? "opacity-0" : ""}`}
                          disabled={isBusy}
                          onConfirmed={async () => {
                            setDeletingFileID(item.id);
                            await deleteFiles([item]);
                            setDeletingFileID(null);
                          }}
                        >
                          <Trans id="Delete" />
                        </ConfirmationButton>
                      </div>
                    </div>
                  </FileTableCell>
                )}
              </SelectableTableRow>
            ))}
          </DividedTableBody>
        </DividedTable>
      </div>
      <CloudFilesPagination
        pageIndex={pageIndex}
        totalCount={totalCount}
        changePage={changePage}
        pageCount={pageCount}
      />
    </div>
  );
}
