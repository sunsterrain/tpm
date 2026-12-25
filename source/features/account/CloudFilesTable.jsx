import { CloudFilesTableHeader } from "./CloudFilesTableHeader.jsx";
import { CloudFileDetailsCell } from "./CloudFileDetailsCell.jsx";
import { CloudFileRowActions } from "./CloudFileRowActions.jsx";
import { CloudFilesPagination } from "./CloudFilesPagination.jsx";

import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.js";

import { Trans } from "@lingui/react";

import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";
import { DividedTable } from "../../shared/ui/common/DividedTable.jsx";

import { DividedTableBody } from "./ui/DividedTableBody.jsx";
import { RelativePaddedCell } from "../../shared/ui/common/RelativePaddedCell.jsx";

import { MutedTableCell } from "./ui/MutedTableCell.jsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.js";

import { CheckboxField } from "../../shared/ui/fields/CheckboxField.jsx";
import { FileTableCell } from "../../shared/ui/common/FileTableCell.jsx";
import { LoadingOverlay } from "../../shared/ui/layout/LoadingOverlay.jsx";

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
  handleScheduleSync,
  pendingFileID,
  setPendingFileID,
  deleteCloudFiles,
  deletingFileID,
  setDeletingFileID,
  handleDownloadFiles,
  count,
  totalCount,
  changePage,
  pageCount,
}) {
  return (
    <div>
      <Stack overflow="auto">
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
              <tr
                data-element-id="cloud-files-item"
                data-element-key={item.id}
                className={joinClassNames(
                  "transition-all cursor-pointer",
                  selectedFiles[item.id]
                    ? "bg-slate-900/10 dark:bg-white/10"
                    : "hover:bg-slate-900/5 dark:hover:bg-white/5",
                )}
                onClick={() => toggleSelectedFile(item.id)}
                key={item.id}
              >
                <RelativePaddedCell>
                  <CheckboxField
                    data-element-id="cloud-files-select-checkbox"
                    disabled={isBusy}
                    type="checkbox"
                    centered
                    disabledOpacity="50"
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
                    handleScheduleSync={handleScheduleSync}
                    pendingFileID={pendingFileID}
                    setPendingFileID={setPendingFileID}
                    deleteCloudFiles={deleteCloudFiles}
                  />
                ) : (
                  <FileTableCell className="min-w-[80px]">
                    <Row justify="end">
                      <Stack position="relative">
                        {deletingFileID === item.id && (
                          <LoadingOverlay>
                            <LoadingSpinner />
                          </LoadingOverlay>
                        )}
                        <ConfirmationButton
                          data-element-id="cloud-files-delete-button"
                          variant="linkStrong"
                          tone="danger"
                          opacity={deletingFileID === item.id ? "none" : undefined}
                          disabled={isBusy}
                          onConfirmed={async () => {
                            setDeletingFileID(item.id);
                            await handleDownloadFiles([item]);
                            setDeletingFileID(null);
                          }}
                        >
                          <Trans id="cnGeoo" /* Delete */ />
                        </ConfirmationButton>
                      </Stack>
                    </Row>
                  </FileTableCell>
                )}
              </tr>
            ))}
          </DividedTableBody>
        </DividedTable>
      </Stack>
      <CloudFilesPagination
        count={count}
        totalCount={totalCount}
        changePage={changePage}
        pageCount={pageCount}
      />
    </div>
  );
}
