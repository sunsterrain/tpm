import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { joinClassNames, formatBytes } from "../../ChatUtilities.jsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function renderAttachmentItem({
  attachmentFile,
  $,
  fullWidth,
  C,
  loading,
  F,
  ProgressNameView,
  uploadProgress,
  V,
  R,
  onViewAttachment,
  error,
  j,
  P,
  D,
  inputRef,
  T,
  O,
  G,
  Z,
  onRename,
  K,
  showDownload,
  X,
  blobURL,
  showPasteAsText,
  onPasteAsText,
  z,
  H,
  showEstimatedCost,
  Y,
  showError,
  onRemove,
}) {
  return (
    <div
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || $.localBlobID}
      className={joinClassNames(
        "group/attachment relative isolate flex max-w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 text-slate-900 transition-colors dark:border-white/15 dark:bg-white/5 dark:text-white",
        fullWidth ? "w-full" : "w-72",
        C &&
          "hover:border-slate-300 hover:bg-slate-50 dark:hover:border-white/25 dark:hover:bg-white/10",
      )}
    >
      {loading && F ? (
        <ProgressNameView
          progress={uploadProgress}
          name={V}
          borderRadius={12}
        />
      ) : null}
      {C ? (
        <button
          data-element-id="attachment-view-button"
          type="button"
          aria-label={R({
            id: "9_euHO",
            values: {
              name: V,
            },
          })}
          onClick={() =>
            onViewAttachment({
              attachment: attachmentFile,
            })
          }
          className="absolute inset-0 z-10 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        />
      ) : null}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400">
        {loading ? (
          <LoadingSpinner className="h-5 w-5" />
        ) : error ? (
          <WarningTriangleIcon className="h-5 w-5 text-amber-500" />
        ) : j ? (
          <img
            src={j}
            alt={""}
            className={joinClassNames(
              "h-full w-full",
              P ? "object-cover" : "object-contain p-1",
            )}
          />
        ) : (
          <AttachmentTypeIcon attachment={attachmentFile} className="h-6 w-6" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1">
          {D ? (
            <input
              data-element-id="attachment-name-input"
              ref={inputRef}
              value={T}
              type="text"
              aria-label={R({
                id: "wjocwa",
              })}
              onChange={(e) => O(e.target.value)}
              onBlur={G}
              onKeyDown={Z}
              className="min-w-0 w-full rounded border border-slate-300 bg-transparent px-1 py-0.5 text-sm outline-none focus:border-blue-500 dark:border-slate-600"
            />
          ) : (
            <span className="truncate text-sm font-medium leading-5" title={V}>
              {V}
            </span>
          )}
          {"clipboard" === $.source && onRename && !D ? (
            <button
              data-element-id="attachment-rename-button"
              type="button"
              onClick={K}
              aria-label={R({
                id: "GHIVqM",
              })}
              data-tooltip-id="global"
              data-tooltip-content={R({
                id: "2wxgft",
              })}
              className="relative z-20 shrink-0 rounded p-1 text-slate-400 hover:bg-slate-900/10 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <EditPencilIcon className="h-3.5 w-3.5" />
            </button>
          ) : null}
          {showDownload ? (
            <button
              data-element-id="attachment-download-button"
              type="button"
              onClick={() =>
                X({
                  blobURL,
                })
              }
              aria-label={R({
                id: "ueLv9s",
              })}
              data-tooltip-id="global"
              data-tooltip-content={R({
                id: "mzI_c-",
              })}
              className="ms-1 shrink-0 text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <DownloadIcon className="h-4 w-4" />
            </button>
          ) : null}
          {showPasteAsText &&
          onPasteAsText &&
          "clipboard" === $.source &&
          !D ? (
            <button
              data-element-id="attachment-paste-as-text-button"
              type="button"
              onClick={onPasteAsText}
              className="relative z-20 shrink-0 whitespace-nowrap text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              <Trans id="U42vrt" />
            </button>
          ) : null}
        </div>
        <div className="mt-0.5 truncate text-xs leading-5 text-slate-500 dark:text-slate-400">
          {error ? (
            z
          ) : (
            <ReactJsxRuntime.Fragment>
              <span>
                {H ||
                  (P
                    ? R({
                        id: "hG89Ed",
                      })
                    : R({
                        id: "J2eKUI",
                      }))}
              </span>
              {null != $.size ? (
                <ReactJsxRuntime.Fragment>
                  {" · "}
                  {formatBytes($.size)}
                </ReactJsxRuntime.Fragment>
              ) : null != $.characters ? (
                <ReactJsxRuntime.Fragment>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="IPXOXm"
                    values={{
                      0: $.characters,
                    }}
                  />
                </ReactJsxRuntime.Fragment>
              ) : null}
              {$.numPages ? (
                <ReactJsxRuntime.Fragment>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="_9PDMB"
                    values={{
                      0: $.numPages,
                    }}
                  />
                </ReactJsxRuntime.Fragment>
              ) : null}
            </ReactJsxRuntime.Fragment>
          )}
          {showEstimatedCost && $.estimatedTokens ? (
            <ReactJsxRuntime.Fragment>
              {" "}
              {"·"}{" "}
              <Trans
                id="G1lxoh"
                values={{
                  0: $.estimatedTokens,
                }}
              />
              {Y ? (
                <span>
                  {" ($"}
                  {Y})
                </span>
              ) : null}
            </ReactJsxRuntime.Fragment>
          ) : null}
        </div>
      </div>
      {showError ? (
        <span
          className="relative z-20 shrink-0 text-amber-500"
          data-tooltip-id="global"
          data-tooltip-content={R({
            id: "YAbrGo",
          })}
        >
          <WarningTriangleIcon className="h-4 w-4" />
        </span>
      ) : C ? (
        <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
      ) : null}
      {onRemove ? (
        <button
          data-element-id="attachment-remove-button"
          type="button"
          onClick={onRemove}
          aria-label={R({
            id: "HLazKQ",
            values: {
              name: V,
            },
          })}
          className="absolute -end-2 -top-2 z-20 rounded-full border border-slate-200 bg-white p-1 text-slate-500 shadow-sm transition-opacity hover:bg-slate-100 focus-visible:opacity-100 md:opacity-0 md:group-hover/attachment:opacity-100 md:group-focus-within/attachment:opacity-100 dark:border-slate-700 dark:bg-zinc-900 dark:text-slate-400 dark:hover:bg-zinc-800"
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </button>
      ) : null}
    </div>
  );
}
