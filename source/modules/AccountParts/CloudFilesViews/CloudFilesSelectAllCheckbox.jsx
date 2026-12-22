import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../../icons/ChevronLeftIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import {
  DoubleChevronLeftIcon,
  DoubleChevronRightIcon,
} from "../../Account.jsx";
import { LocalizedFileSizeFormatter } from "../../attachments/LocalizedFileSizeFormatter.jsx";
import { AttachmentBlobUrlHook } from "../../attachments/AttachmentBlobUrlHook.jsx";
import { resourceTypes, joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Tooltip } from "react-tooltip";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as LodashRange from "lodash/range";
import { Stack } from "../../components/ui/Stack.jsx";
import { DividedTable } from "../../components/common/DividedTable.jsx";
import { RelativePaddedHeaderCell } from "../../components/common/RelativePaddedHeaderCell.jsx";
import { SemiboldHeaderCell } from "../../components/common/SemiboldHeaderCell.jsx";
import { NoWrapHeaderCell } from "../../components/common/NoWrapHeaderCell.jsx";
import { RelativeHeaderCell } from "../../components/common/RelativeHeaderCell.jsx";
import { DividedTableBody } from "../../components/common/DividedTableBody.jsx";
import { RelativePaddedCell } from "../../components/common/RelativePaddedCell.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { MutedTableCell } from "../../components/common/MutedTableCell.jsx";
import { SlateBodyParagraph } from "../../components/common/SlateBodyParagraph.jsx";
import { TextButton } from "../../components/common/TextButton.jsx";
export function CloudFilesSelectAllCheckbox({
  h: value,
  eL: eL2,
  H: H10,
  eg: eg2,
  dataType,
  ev: ev2,
  S: S10,
  eb: eb2,
  C: C10,
  ej: ej2,
  g: value2,
  j: callback,
  eC: eC2,
  y: value3,
  w: callback2,
  eN: eN2,
  p: value4,
  b: callback3,
  ew: ew2,
  L: L10,
  E: E10,
  ey: ey2,
  eE: eE2,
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
                  disabled={value}
                  type="checkbox"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0 disabled:opacity-50"
                  checked={eL2 === H10.length}
                  onChange={(event) => {
                    eg2(event.target.checked);
                  }}
                />
              </RelativePaddedHeaderCell>
              <SemiboldHeaderCell scope="col">
                {dataType === resourceTypes.BLOB ? (
                  <Trans id="J2eKUI" />
                ) : (
                  <Trans id="MHrjPM" />
                )}
              </SemiboldHeaderCell>
              <NoWrapHeaderCell scope="col">
                <a
                  data-element-id="cloud-files-sort-size-link"
                  href="#"
                  className="items-center gap-2 inline-flex"
                  onClick={() => ev2("size")}
                >
                  <Trans id="Cj2Gtd" />
                  <span
                    className={joinClassNames(
                      "flex-none",
                      S10.sortBy === "size" && S10.order
                        ? "text-slate-600 dark:text-slate-300"
                        : "invisible text-gray-500",
                      S10.order === "asc" ? "-scale-y-100" : "",
                    )}
                  >
                    <ChevronDownIcon
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </NoWrapHeaderCell>
              <NoWrapHeaderCell scope="col">
                <a
                  data-element-id="cloud-files-sort-date-link"
                  href="#"
                  className="inline-flex items-center gap-2"
                  onClick={() => (eb2 ? ev2("deletedAt") : ev2("syncedAt"))}
                >
                  {dataType === resourceTypes.BLOB ? (
                    <Trans id="9Vfh5E" />
                  ) : eb2 ? (
                    <Trans id="ffopwl" />
                  ) : (
                    <Trans id="sP8i1e" />
                  )}
                  <span
                    className={joinClassNames(
                      "flex-none",
                      (S10.sortBy === "syncedAt" ||
                        S10.sortBy === "deletedAt") &&
                        S10.order
                        ? "text-slate-600 dark:text-slate-300"
                        : "invisible",
                      S10.order === "asc" ? "-scale-y-100" : "",
                    )}
                  >
                    <ChevronDownIcon
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </NoWrapHeaderCell>
              <RelativeHeaderCell scope="col" />
            </tr>
          </thead>
          <DividedTableBody data-element-id="cloud-files-list">
            {H10.map((item) => (
              <tr
                data-element-id="cloud-files-item"
                data-element-key={item.id}
                className={joinClassNames(
                  "transition-all cursor-pointer",
                  C10[item.id]
                    ? "bg-slate-900/10 dark:bg-white/10"
                    : "hover:bg-slate-900/5 dark:hover:bg-white/5",
                )}
                onClick={() => ej2(item.id)}
                key={item.id}
              >
                <RelativePaddedCell>
                  <input
                    data-element-id="cloud-files-select-checkbox"
                    disabled={value}
                    type="checkbox"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0 disabled:opacity-50"
                    checked={C10[item.id]}
                    onChange={(event) => {
                      event.stopPropagation();
                      ej2(item.id);
                    }}
                  />
                </RelativePaddedCell>
                <td className="p-3 text-sm">
                  {dataType !== resourceTypes.BLOB ? (
                    <Text as="p" scale="sm" tone="strong">
                      {item.chatTitle ||
                        item.data?.title ||
                        item.data?.name ||
                        "-"}
                    </Text>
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
                        let value5;
                        return (
                          <Stack layout="row" align="center" gapX="3">
                            <button
                              data-element-id="cloud-files-open-button"
                              onClick={(event) => {
                                event.stopPropagation();
                                blobURL && window.open(blobURL);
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
                                {((value5 =
                                  item.contentDisposition.match(
                                    /filename="(.+)"/,
                                  ))
                                  ? value5[1]
                                  : null) ||
                                  i18n._({
                                    id: "mo7HDj",
                                  })}
                              </div>
                            )}
                            {item.expiredAt ? (
                              <ReactJsxRuntime.Fragment>
                                <Tooltip id={"expired-file" + item.id}>
                                  <Stack textSize="xs" space="2" mb="2">
                                    <Stack
                                      layout="row"
                                      align="center"
                                      justify="start"
                                      gap="2"
                                    >
                                      <WarningTriangleIcon className="w-5 h-5" />
                                      <Stack weight="medium">
                                        <Trans id="lyLs7B" />
                                      </Stack>
                                    </Stack>
                                    <div>
                                      <Trans id="13rt0y" />
                                    </div>
                                    <div>
                                      <Trans id="XB_MnE" />
                                    </div>
                                    <div>
                                      <Trans id="tBUJZI" />
                                    </div>
                                  </Stack>
                                </Tooltip>
                                <WarningTriangleIcon
                                  data-tooltip-id={"expired-file" + item.id}
                                  className="shrink-0 text-yellow-500 block"
                                  width="16"
                                  height="16"
                                />
                              </ReactJsxRuntime.Fragment>
                            ) : null}
                          </Stack>
                        );
                      }}
                    </AttachmentBlobUrlHook>
                  )}
                </td>
                <MutedTableCell>
                  <span>{LocalizedFileSizeFormatter(item.size)}</span>
                </MutedTableCell>
                <MutedTableCell>
                  {eb2
                    ? new Date(item.deletedAt).toLocaleString()
                    : new Date(item.syncedAt).toLocaleString()}
                </MutedTableCell>
                {eb2 ? (
                  <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400 min-w-[160px]">
                    <Stack layout="row" justify="end" align="center" gap="3">
                      <Stack position="relative">
                        {value2 === item.id ? (
                          <Stack layout="row" align="center" justify="center">
                            <LoadingSpinner />
                          </Stack>
                        ) : (
                          <ConfirmationButton
                            data-element-id="cloud-files-permanent-delete-button"
                            className={joinClassNames(
                              "text-red-600 dark:text-red-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            )}
                            disabled={value}
                            onConfirmed={async () => {
                              callback(item.id);
                              await eC2([item]);
                              callback(null);
                            }}
                            confirmText={() => (
                              <Text
                                data-tooltip-id="global"
                                data-tooltip-content={i18n._({
                                  id: "HiwCVF",
                                })}
                                tone="danger"
                                weight="semibold"
                                className="hover:underline"
                              >
                                <Trans id="Aqw8Kb" />
                              </Text>
                            )}
                          >
                            <Trans id="cnGeoo" />
                          </ConfirmationButton>
                        )}
                      </Stack>
                      <Stack position="relative">
                        {value3 === item.id ? (
                          <Stack layout="row" align="center" justify="center">
                            <LoadingSpinner />
                          </Stack>
                        ) : (
                          <button
                            data-element-id="cloud-files-restore-button"
                            className={joinClassNames(
                              "text-green-600 dark:text-green-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            )}
                            disabled={value}
                            onClick={async (event) => {
                              event.stopPropagation();
                              callback2(item.id);
                              await eN2([item]);
                              callback2(null);
                            }}
                          >
                            <Trans id="yKu_3Y" />
                          </button>
                        )}
                      </Stack>
                    </Stack>
                  </td>
                ) : (
                  <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400 min-w-[80px]">
                    <Stack layout="row" justify="end" align="center">
                      <Stack position="relative">
                        {value4 === item.id && (
                          <Stack
                            layout="row"
                            align="center"
                            justify="center"
                            fullWidth
                            position="absolute"
                            fullHeight
                            className={joinClassNames("start-0 top-0")}
                          >
                            <LoadingSpinner />
                          </Stack>
                        )}
                        <ConfirmationButton
                          data-element-id="cloud-files-delete-button"
                          className={joinClassNames(
                            "text-red-600 dark:text-red-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            value4 === item.id ? "opacity-0" : "",
                          )}
                          disabled={value}
                          onConfirmed={async () => {
                            callback3(item.id);
                            await ew2([item]);
                            callback3(null);
                          }}
                        >
                          <Trans id="cnGeoo" />
                        </ConfirmationButton>
                      </Stack>
                    </Stack>
                  </td>
                )}
              </tr>
            ))}
          </DividedTableBody>
        </DividedTable>
      </Stack>
      <Stack
        layout="wrap"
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
            values={{
              0: Math.min(50 * L10 + 1, E10),
              1: Math.min((L10 + 1) * 50, E10),
              totalResult: E10,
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
            onClick={() => ey2(0)}
            disabled={L10 < 1}
          >
            <DoubleChevronLeftIcon className="h-3.5 w-3.5 shrink-0" />
          </TextButton>
          <TextButton
            data-element-id="cloud-files-previous-page-button"
            onClick={() => ey2(L10 - 1)}
            disabled={L10 < 1}
          >
            <ChevronLeftIcon className="h-3 w-3 shrink-0" />
          </TextButton>
          {(0, LodashRange.default)(
            Math.max(0, Math.min(eE2 - 4, L10 - 2)),
            Math.min(eE2, Math.max(4, L10 + 2)) + 1,
          ).map((item) => (
            <button
              data-element-id="cloud-files-page-button"
              data-element-key={item}
              className={joinClassNames(
                "hover:underline text-gray-600 text-sm dark:text-white",
                L10 === item ? "font-bold" : "",
              )}
              onClick={() => ey2(item)}
              key={item}
            >
              {item + 1}
            </button>
          ))}
          <TextButton
            data-element-id="cloud-files-next-page-button"
            onClick={() => ey2(L10 + 1)}
            disabled={L10 > eE2 - 1}
          >
            <ChevronRightIcon className="h-3 w-3 shrink-0" />
          </TextButton>
          <TextButton
            data-element-id="cloud-files-last-page-button"
            onClick={() => ey2(eE2)}
            disabled={L10 > eE2 - 1}
          >
            <DoubleChevronRightIcon className="h-3.5 w-3.5 shrink-0" />
          </TextButton>
        </div>
      </Stack>
    </div>
  );
}
