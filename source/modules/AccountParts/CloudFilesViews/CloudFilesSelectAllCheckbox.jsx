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
export function renderCloudFilesSelectAllCheckbox({
  h,
  eL,
  H,
  eg,
  dataType,
  ev,
  S,
  eb,
  C,
  ej,
  g,
  j,
  eC,
  y,
  w,
  eN,
  p,
  b,
  ew,
  L,
  E,
  ey,
  eE,
}) {
  return (
    <div>
      <div className="overflow-auto">
        <table className="w-full min-w-[540px] divide-y divide-slate-900/10 dark:divide-white/10">
          <thead>
            <tr>
              <th scope="col" className="relative px-7">
                <input
                  data-element-id="cloud-files-select-all-checkbox"
                  disabled={h}
                  type="checkbox"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0 disabled:opacity-50"
                  checked={eL === H.length}
                  onChange={(e) => {
                    eg(e.target.checked);
                  }}
                />
              </th>
              <th
                scope="col"
                className="font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
              >
                {dataType === resourceTypes.BLOB ? (
                  <Trans id="J2eKUI" />
                ) : (
                  <Trans id="MHrjPM" />
                )}
              </th>
              <th
                scope="col"
                className="whitespace-nowrap font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
              >
                <a
                  data-element-id="cloud-files-sort-size-link"
                  href="#"
                  className="items-center gap-2 inline-flex"
                  onClick={() => ev("size")}
                >
                  <Trans id="Cj2Gtd" />
                  <span
                    className={joinClassNames(
                      "flex-none",
                      "size" === S.sortBy && S.order
                        ? "text-slate-600 dark:text-slate-300"
                        : "invisible text-gray-500",
                      "asc" === S.order ? "-scale-y-100" : "",
                    )}
                  >
                    <ChevronDownIcon
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </th>
              <th
                scope="col"
                className="whitespace-nowrap font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
              >
                <a
                  data-element-id="cloud-files-sort-date-link"
                  href="#"
                  className="inline-flex items-center gap-2"
                  onClick={() => (eb ? ev("deletedAt") : ev("syncedAt"))}
                >
                  {dataType === resourceTypes.BLOB ? (
                    <Trans id="9Vfh5E" />
                  ) : eb ? (
                    <Trans id="ffopwl" />
                  ) : (
                    <Trans id="sP8i1e" />
                  )}
                  <span
                    className={joinClassNames(
                      "flex-none",
                      ("syncedAt" === S.sortBy || "deletedAt" === S.sortBy) &&
                        S.order
                        ? "text-slate-600 dark:text-slate-300"
                        : "invisible",
                      "asc" === S.order ? "-scale-y-100" : "",
                    )}
                  >
                    <ChevronDownIcon
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </th>
              <th scope="col" className="relative py-3.5 ps-3 pe-0" />
            </tr>
          </thead>
          <tbody
            data-element-id="cloud-files-list"
            className="divide-y divide-slate-100 dark:divide-white/5"
          >
            {H.map((l) => (
              <tr
                data-element-id="cloud-files-item"
                data-element-key={l.id}
                className={joinClassNames(
                  "transition-all cursor-pointer",
                  C[l.id]
                    ? "bg-slate-900/10 dark:bg-white/10"
                    : "hover:bg-slate-900/5 dark:hover:bg-white/5",
                )}
                onClick={() => ej(l.id)}
                key={l.id}
              >
                <td className="relative px-7">
                  <input
                    data-element-id="cloud-files-select-checkbox"
                    disabled={h}
                    type="checkbox"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0 disabled:opacity-50"
                    checked={C[l.id]}
                    onChange={(e) => {
                      e.stopPropagation();
                      ej(l.id);
                    }}
                  />
                </td>
                <td className="p-3 text-sm">
                  {dataType !== resourceTypes.BLOB ? (
                    <p className="text-sm text-slate-900 dark:text-white">
                      {l.chatTitle || l.data?.title || l.data?.name || "-"}
                    </p>
                  ) : (
                    <AttachmentBlobUrlHook
                      attachment={{
                        type: "tm_blob_file",
                        sync: {
                          url: l.url,
                          blobID: l.id,
                        },
                      }}
                    >
                      {({ blobURL }) => {
                        let i;
                        return (
                          <div className="flex items-center gap-x-3">
                            <button
                              data-element-id="cloud-files-open-button"
                              onClick={(t) => {
                                t.stopPropagation();
                                blobURL && window.open(blobURL);
                              }}
                              disabled={!blobURL}
                              className="rounded-full hover:bg-slate-900/10 dark:hover:bg-white/10 p-1 disabled:opacity-50"
                            >
                              <DownloadIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-400" />
                            </button>
                            {l.contentType?.startsWith("image") ? (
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
                                {((i =
                                  l.contentDisposition.match(/filename="(.+)"/))
                                  ? i[1]
                                  : null) ||
                                  i18n._({
                                    id: "mo7HDj",
                                  })}
                              </div>
                            )}
                            {l.expiredAt ? (
                              <ReactJsxRuntime.Fragment>
                                <Tooltip id={"expired-file" + l.id}>
                                  <div className="text-xs space-y-2 mb-2">
                                    <div className="flex items-center justify-start gap-2">
                                      <WarningTriangleIcon className="w-5 h-5" />
                                      <div className="font-medium">
                                        <Trans id="lyLs7B" />
                                      </div>
                                    </div>
                                    <div>
                                      <Trans id="13rt0y" />
                                    </div>
                                    <div>
                                      <Trans id="XB_MnE" />
                                    </div>
                                    <div>
                                      <Trans id="tBUJZI" />
                                    </div>
                                  </div>
                                </Tooltip>
                                <WarningTriangleIcon
                                  data-tooltip-id={"expired-file" + l.id}
                                  className="shrink-0 text-yellow-500 block"
                                  width="16"
                                  height="16"
                                />
                              </ReactJsxRuntime.Fragment>
                            ) : null}
                          </div>
                        );
                      }}
                    </AttachmentBlobUrlHook>
                  )}
                </td>
                <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400">
                  <span>{LocalizedFileSizeFormatter(l.size)}</span>
                </td>
                <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400">
                  {eb
                    ? new Date(l.deletedAt).toLocaleString()
                    : new Date(l.syncedAt).toLocaleString()}
                </td>
                {eb ? (
                  <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400 min-w-[160px]">
                    <div className="flex justify-end items-center gap-3">
                      <div className="relative">
                        {g === l.id ? (
                          <div className="flex items-center justify-center">
                            <LoadingSpinner />
                          </div>
                        ) : (
                          <ConfirmationButton
                            data-element-id="cloud-files-permanent-delete-button"
                            className={joinClassNames(
                              "text-red-600 dark:text-red-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            )}
                            disabled={h}
                            onConfirmed={async () => {
                              j(l.id);
                              await eC([l]);
                              j(null);
                            }}
                            confirmText={() => (
                              <span
                                data-tooltip-id="global"
                                data-tooltip-content={i18n._({
                                  id: "HiwCVF",
                                })}
                                className="text-red-600 dark:text-red-400 font-semibold hover:underline"
                              >
                                <Trans id="Aqw8Kb" />
                              </span>
                            )}
                          >
                            <Trans id="cnGeoo" />
                          </ConfirmationButton>
                        )}
                      </div>
                      <div className="relative">
                        {y === l.id ? (
                          <div className="flex items-center justify-center">
                            <LoadingSpinner />
                          </div>
                        ) : (
                          <button
                            data-element-id="cloud-files-restore-button"
                            className={joinClassNames(
                              "text-green-600 dark:text-green-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            )}
                            disabled={h}
                            onClick={async (e) => {
                              e.stopPropagation();
                              w(l.id);
                              await eN([l]);
                              w(null);
                            }}
                          >
                            <Trans id="yKu_3Y" />
                          </button>
                        )}
                      </div>
                    </div>
                  </td>
                ) : (
                  <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400 min-w-[80px]">
                    <div className="flex justify-end items-center">
                      <div className="relative">
                        {p === l.id && (
                          <div
                            className={joinClassNames(
                              "absolute start-0 top-0 w-full h-full flex items-center justify-center",
                            )}
                          >
                            <LoadingSpinner />
                          </div>
                        )}
                        <ConfirmationButton
                          data-element-id="cloud-files-delete-button"
                          className={joinClassNames(
                            "text-red-600 dark:text-red-400 font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
                            p === l.id ? "opacity-0" : "",
                          )}
                          disabled={h}
                          onConfirmed={async () => {
                            b(l.id);
                            await ew([l]);
                            b(null);
                          }}
                        >
                          <Trans id="cnGeoo" />
                        </ConfirmationButton>
                      </div>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2 items-center justify-between p-3 border-t border-slate-900/10 dark:border-white/10">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <Trans
            id="pRcxFW"
            values={{
              0: Math.min(50 * L + 1, E),
              1: Math.min((L + 1) * 50, E),
              totalResult: E,
            }}
            components={{
              0: <span className="font-medium" />,
              1: <span className="font-medium" />,
              2: <span className="font-medium" />,
            }}
          />
        </p>
        <div className="ms-auto flex gap-x-5 text-slate-600 dark:text-slate-300">
          <button
            data-element-id="cloud-files-first-page-button"
            className="hover:underline font-semibold text-sm disabled:pointer-events-none disabled:text-gray-400"
            onClick={() => ey(0)}
            disabled={L < 1}
          >
            <DoubleChevronLeftIcon className="h-3.5 w-3.5 shrink-0" />
          </button>
          <button
            data-element-id="cloud-files-previous-page-button"
            className="hover:underline font-semibold text-sm disabled:pointer-events-none disabled:text-gray-400"
            onClick={() => ey(L - 1)}
            disabled={L < 1}
          >
            <ChevronLeftIcon className="h-3 w-3 shrink-0" />
          </button>
          {(0, LodashRange.default)(
            Math.max(0, Math.min(eE - 4, L - 2)),
            Math.min(eE, Math.max(4, L + 2)) + 1,
          ).map((e) => (
            <button
              data-element-id="cloud-files-page-button"
              data-element-key={e}
              className={joinClassNames(
                "hover:underline text-gray-600 text-sm dark:text-white",
                L === e ? "font-bold" : "",
              )}
              onClick={() => ey(e)}
              key={e}
            >
              {e + 1}
            </button>
          ))}
          <button
            data-element-id="cloud-files-next-page-button"
            className="hover:underline font-semibold text-sm disabled:pointer-events-none disabled:text-gray-400"
            onClick={() => ey(L + 1)}
            disabled={L > eE - 1}
          >
            <ChevronRightIcon className="h-3 w-3 shrink-0" />
          </button>
          <button
            data-element-id="cloud-files-last-page-button"
            className="hover:underline font-semibold text-sm disabled:pointer-events-none disabled:text-gray-400"
            onClick={() => ey(eE)}
            disabled={L > eE - 1}
          >
            <DoubleChevronRightIcon className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
