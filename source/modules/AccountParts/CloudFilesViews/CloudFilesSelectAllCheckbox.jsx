import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../../icons/ChevronLeftIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import "../../icons/ChevronDownIcon.jsx";
import {
  DoubleChevronLeftIcon,
  DoubleChevronRightIcon,
} from "../../Account.jsx";
import { LocalizedFileSizeFormatter } from "../../attachments/LocalizedFileSizeFormatter.jsx";
import { AttachmentBlobUrlHook } from "../../attachments/AttachmentBlobUrlHook.jsx";
import { resourceTypes } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Tooltip } from "react-tooltip";
import range from "lodash/range";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { DividedTable } from "../../components/common/DividedTable.jsx";
import { RelativePaddedHeaderCell } from "../../components/common/RelativePaddedHeaderCell.jsx";
import { SemiboldHeaderCell } from "../../components/common/SemiboldHeaderCell.jsx";
import { NoWrapHeaderCell } from "../../components/common/NoWrapHeaderCell.jsx";
import { RelativeHeaderCell } from "../../components/common/RelativeHeaderCell.jsx";
import { DividedTableBody } from "../../components/common/DividedTableBody.jsx";
import { RelativePaddedCell } from "../../components/common/RelativePaddedCell.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { MutedTableCell } from "../../components/common/MutedTableCell.jsx";
import { SlateBodyParagraph } from "../../components/common/SlateBodyParagraph.jsx";
import { TextButton } from "../../components/common/TextButton.jsx";
import { SortIndicator } from "../../components/common/SortIndicator.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function CloudFilesSelectAllCheckbox({
  isBusy,
  length,
  files,
  updateSelectedFiles,
  dataType,
  changeSort,
  sort,
  matches,
  selectedFiles,
  updateSelectedFiles2,
  id,
  setState,
  handleScheduleSync,
  y: pendingFileID,
  setPendingFileID,
  handleScheduleSync2,
  p: busyFileID,
  setState2,
  handleScheduleSync3,
  count,
  totalCount,
  changePage,
  amount: pageCount,
}) {
  return (
    <div>
      <Stack overflow="auto">
        <DividedTable>
          <thead>
            <tr>
              <RelativePaddedHeaderCell scope="col">
                <input
                  data-element-id="cloud-files-select-all-checkbox"
                  disabled={isBusy}
                  type="checkbox"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0 disabled:opacity-50"
                  checked={length === files.length}
                  onChange={(event) => {
                    updateSelectedFiles(event.target.checked);
                  }}
                />
              </RelativePaddedHeaderCell>
              <SemiboldHeaderCell scope="col">
                {dataType === resourceTypes.BLOB ? (
                  <Trans id="J2eKUI" /* File */ />
                ) : (
                  <Trans id="MHrjPM" /* Title */ />
                )}
              </SemiboldHeaderCell>
              <NoWrapHeaderCell scope="col">
                <a
                  data-element-id="cloud-files-sort-size-link"
                  href="#"
                  className="items-center gap-2 inline-flex"
                  onClick={() => changeSort("size")}
                >
                  <Trans id="Cj2Gtd" /* Size */ />
                  <SortIndicator
                    className="flex-none"
                    active={sort.sortBy === "size" && sort.order}
                    inactiveClassName="invisible text-gray-500"
                    ascending={sort.order === "asc"}
                  />
                </a>
              </NoWrapHeaderCell>
              <NoWrapHeaderCell scope="col">
                <a
                  data-element-id="cloud-files-sort-date-link"
                  href="#"
                  className="inline-flex items-center gap-2"
                  onClick={() =>
                    matches ? changeSort("deletedAt") : changeSort("syncedAt")
                  }
                >
                  {dataType === resourceTypes.BLOB ? (
                    <Trans id="9Vfh5E" /* Uploaded At */ />
                  ) : matches ? (
                    <Trans id="ffopwl" /* Deleted At */ />
                  ) : (
                    <Trans id="sP8i1e" /* Synced At */ />
                  )}
                  <SortIndicator
                    className="flex-none"
                    active={
                      (sort.sortBy === "syncedAt" ||
                        sort.sortBy === "deletedAt") &&
                      sort.order
                    }
                    inactiveClassName="invisible"
                    ascending={sort.order === "asc"}
                  />
                </a>
              </NoWrapHeaderCell>
              <RelativeHeaderCell scope="col" />
            </tr>
          </thead>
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
                onClick={() => updateSelectedFiles2(item.id)}
                key={item.id}
              >
                <RelativePaddedCell>
                  <input
                    data-element-id="cloud-files-select-checkbox"
                    disabled={isBusy}
                    type="checkbox"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0 disabled:opacity-50"
                    checked={selectedFiles[item.id]}
                    onChange={(event) => {
                      event.stopPropagation();
                      updateSelectedFiles2(item.id);
                    }}
                  />
                </RelativePaddedCell>
                <td className="p-3 text-sm">
                  {dataType !== resourceTypes.BLOB ? (
                    <Paragraph scale="sm" tone="strong">
                      {item.chatTitle ||
                        item.data?.title ||
                        item.data?.name ||
                        "-"}
                    </Paragraph>
                  ) : (
                    <AttachmentBlobUrlHook
                      attachment={{
                        type: "tm_blob_file",
                        sync: {
                          url: item.url,
                          blobID: item.id,
                        },
                      }}
                    >
                      {({ blobURL }) => {
                        let match;
                        return (
                          <Row gapX="3">
                            <button
                              data-element-id="cloud-files-open-button"
                              onClick={(event) => {
                                event.stopPropagation();
                                if (blobURL) {
                                  window.open(blobURL);
                                }
                              }}
                              disabled={!blobURL}
                              className="rounded-full hover:bg-slate-900/10 dark:hover:bg-white/10 p-1 disabled:opacity-50"
                            >
                              <DownloadIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-400" />
                            </button>
                            {item.contentType?.startsWith("image") ? (
                              blobURL ? (
                                <div>
                                  <img
                                    src={blobURL}
                                    className="h-[100px] object-contain"
                                  />
                                </div>
                              ) : (
                                <LoadingSpinner />
                              )
                            ) : (
                              <div>
                                {((match =
                                  item.contentDisposition.match(
                                    /filename="(.+)"/,
                                  ))
                                  ? match[1]
                                  : null) ||
                                  i18n._({
                                    id: "mo7HDj" /* (No title) */,
                                  })}
                              </div>
                            )}
                            {item.expiredAt ? (
                              <>
                                <Tooltip id={"expired-file" + item.id}>
                                  <Stack textSize="xs" space="2" mb="2">
                                    <Row justify="start" gap="2">
                                      <WarningTriangleIcon className="w-5 h-5" />
                                      <Stack weight="medium">
                                        <Trans id="lyLs7B" /* Expired File */ />
                                      </Stack>
                                    </Row>
                                    <div>
                                      <Trans
                                        id="13rt0y" /* This attachment has expired due to the deletion of its associated chat, agent, or related... */
                                      />
                                    </div>
                                    <div>
                                      <Trans
                                        id="XB_MnE" /* The file will be permanently removed soon. Please download it if you want to keep a copy. */
                                      />
                                    </div>
                                    <div>
                                      <Trans
                                        id="tBUJZI" /* This file does not count toward your storage quota. You may delete it immediately if desir... */
                                      />
                                    </div>
                                  </Stack>
                                </Tooltip>
                                <WarningTriangleIcon
                                  data-tooltip-id={"expired-file" + item.id}
                                  className="shrink-0 text-yellow-500 block"
                                  width="16"
                                  height="16"
                                />
                              </>
                            ) : null}
                          </Row>
                        );
                      }}
                    </AttachmentBlobUrlHook>
                  )}
                </td>
                <MutedTableCell>
                  <span>{LocalizedFileSizeFormatter(item.size)}</span>
                </MutedTableCell>
                <MutedTableCell>
                  {matches
                    ? new Date(item.deletedAt).toLocaleString()
                    : new Date(item.syncedAt).toLocaleString()}
                </MutedTableCell>
                {matches ? (
                  <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400 min-w-[160px]">
                    <Row justify="end" gap="3">
                      <Stack position="relative">
                        {id === item.id ? (
                          <CenteredRow>
                            <LoadingSpinner />
                          </CenteredRow>
                        ) : (
                          <ConfirmationButton
                            data-element-id="cloud-files-permanent-delete-button"
                            className={joinClassNames(
                              "text-red-600 dark:text-red-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            )}
                            disabled={isBusy}
                            onConfirmed={async () => {
                              setState(item.id);
                              await handleScheduleSync([item]);
                              setState(null);
                            }}
                            confirmText={() => (
                              <Text
                                data-tooltip-id="global"
                                data-tooltip-content={i18n._({
                                  id: "HiwCVF" /* This action is not undoable. Click again to confirm. */,
                                })}
                                tone="danger"
                                weight="semibold"
                                className="hover:underline"
                              >
                                <Trans id="Aqw8Kb" /* Sure? */ />
                              </Text>
                            )}
                          >
                            <Trans id="cnGeoo" /* Delete */ />
                          </ConfirmationButton>
                        )}
                      </Stack>
                      <Stack position="relative">
                        {pendingFileID === item.id ? (
                          <CenteredRow>
                            <LoadingSpinner />
                          </CenteredRow>
                        ) : (
                          <button
                            data-element-id="cloud-files-restore-button"
                            className={joinClassNames(
                              "text-green-600 dark:text-green-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            )}
                            disabled={isBusy}
                            onClick={async (event) => {
                              event.stopPropagation();
                              setPendingFileID(item.id);
                              await handleScheduleSync2([item]);
                              setPendingFileID(null);
                            }}
                          >
                            <Trans id="yKu_3Y" /* Restore */ />
                          </button>
                        )}
                      </Stack>
                    </Row>
                  </td>
                ) : (
                  <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400 min-w-[80px]">
                    <Row justify="end">
                      <Stack position="relative">
                        {busyFileID === item.id && (
                          <CenteredRow
                            fullWidth
                            position="absolute"
                            fullHeight
                            className={joinClassNames("start-0 top-0")}
                          >
                            <LoadingSpinner />
                          </CenteredRow>
                        )}
                        <ConfirmationButton
                          data-element-id="cloud-files-delete-button"
                          className={joinClassNames(
                            "text-red-600 dark:text-red-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            busyFileID === item.id ? "opacity-0" : "",
                          )}
                          disabled={isBusy}
                          onConfirmed={async () => {
                            setState2(item.id);
                            await handleScheduleSync3([item]);
                            setState2(null);
                          }}
                        >
                          <Trans id="cnGeoo" /* Delete */ />
                        </ConfirmationButton>
                      </Stack>
                    </Row>
                  </td>
                )}
              </tr>
            ))}
          </DividedTableBody>
        </DividedTable>
      </Stack>
      <WrappingRow
        gap="2"
        align="center"
        justify="between"
        padding="3"
        borderTop
        className="border-slate-900/10 dark:border-white/10"
      >
        <SlateBodyParagraph>
          <Trans
            id="pRcxFW"
            /* Showing <0>{0}</0> to <1>{1}</1> of <2>{totalResult}</2> results */ values={{
              0: Math.min(50 * count + 1, totalCount),
              1: Math.min((count + 1) * 50, totalCount),
              totalResult: totalCount,
            }}
            components={{
              0: <Text weight="medium" />,
              1: <Text weight="medium" />,
              2: <Text weight="medium" />,
            }}
          />
        </SlateBodyParagraph>
        <div className="ms-auto flex gap-x-5 text-slate-600 dark:text-slate-300">
          <TextButton
            data-element-id="cloud-files-first-page-button"
            onClick={() => changePage(0)}
            disabled={count < 1}
          >
            <DoubleChevronLeftIcon className="h-3.5 w-3.5 shrink-0" />
          </TextButton>
          <TextButton
            data-element-id="cloud-files-previous-page-button"
            onClick={() => changePage(count - 1)}
            disabled={count < 1}
          >
            <ChevronLeftIcon className="h-3 w-3 shrink-0" />
          </TextButton>
          {range(
            Math.max(0, Math.min(pageCount - 4, count - 2)),
            Math.min(pageCount, Math.max(4, count + 2)) + 1,
          ).map((item) => (
            <button
              data-element-id="cloud-files-page-button"
              data-element-key={item}
              className={joinClassNames(
                "hover:underline text-gray-600 text-sm dark:text-white",
                count === item ? "font-bold" : "",
              )}
              onClick={() => changePage(item)}
              key={item}
            >
              {item + 1}
            </button>
          ))}
          <TextButton
            data-element-id="cloud-files-next-page-button"
            onClick={() => changePage(count + 1)}
            disabled={count > pageCount - 1}
          >
            <ChevronRightIcon className="h-3 w-3 shrink-0" />
          </TextButton>
          <TextButton
            data-element-id="cloud-files-last-page-button"
            onClick={() => changePage(pageCount)}
            disabled={count > pageCount - 1}
          >
            <DoubleChevronRightIcon className="h-3.5 w-3.5 shrink-0" />
          </TextButton>
        </div>
      </WrappingRow>
    </div>
  );
}
