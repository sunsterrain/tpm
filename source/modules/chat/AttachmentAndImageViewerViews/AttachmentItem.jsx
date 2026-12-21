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
import { AttachmentViewButton } from "../../components/buttons/AttachmentViewButton.jsx";
import { AttachmentNameInput } from "../../components/forms/AttachmentNameInput.jsx";
import { AttachmentRenameButton } from "../../components/buttons/AttachmentRenameButton.jsx";
import { AttachmentDownloadButton } from "../../components/buttons/AttachmentDownloadButton.jsx";
import { AttachmentPasteAsTextButton } from "../../components/buttons/AttachmentPasteAsTextButton.jsx";
import { AttachmentRemoveButton } from "../../components/buttons/AttachmentRemoveButton.jsx";
export function renderAttachmentItem({
  attachmentFile,
  $: $10,
  fullWidth,
  C: C10,
  loading,
  F: F10,
  ProgressNameView,
  uploadProgress,
  V: V10,
  R: R10,
  onViewAttachment,
  error,
  j: value,
  P: P10,
  D: D10,
  inputRef,
  T: T10,
  O: O10,
  G: G10,
  Z: Z10,
  onRename,
  K: K10,
  showDownload,
  X: X10,
  blobURL,
  showPasteAsText,
  onPasteAsText,
  z: value2,
  H: H10,
  showEstimatedCost,
  Y: Y10,
  showError,
  onRemove,
}) {
  return (
    <div
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || $10.localBlobID}
      className={joinClassNames(
        "group/attachment relative isolate flex max-w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 text-slate-900 transition-colors dark:border-white/15 dark:bg-white/5 dark:text-white",
        fullWidth ? "w-full" : "w-72",
        C10 &&
          "hover:border-slate-300 hover:bg-slate-50 dark:hover:border-white/25 dark:hover:bg-white/10",
      )}
    >
      {loading && F10 ? (
        <ProgressNameView
          progress={uploadProgress}
          name={V10}
          borderRadius={12}
        />
      ) : null}
      {C10 ? (
        <AttachmentViewButton
          type="button"
          aria-label={R10({
            id: "9_euHO",
            values: {
              name: V10,
            },
          })}
          onClick={() =>
            onViewAttachment({
              attachment: attachmentFile,
            })
          }
        />
      ) : null}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400">
        {loading ? (
          <LoadingSpinner className="h-5 w-5" />
        ) : error ? (
          <WarningTriangleIcon className="h-5 w-5 text-amber-500" />
        ) : value ? (
          <img
            src={value}
            alt={""}
            className={joinClassNames(
              "h-full w-full",
              P10 ? "object-cover" : "object-contain p-1",
            )}
          />
        ) : (
          <AttachmentTypeIcon attachment={attachmentFile} className="h-6 w-6" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1">
          {D10 ? (
            <AttachmentNameInput
              ref={inputRef}
              value={T10}
              type="text"
              aria-label={R10({
                id: "wjocwa",
              })}
              onChange={(event) => O10(event.target.value)}
              onBlur={G10}
              onKeyDown={Z10}
            />
          ) : (
            <span
              className="truncate text-sm font-medium leading-5"
              title={V10}
            >
              {V10}
            </span>
          )}
          {"clipboard" === $10.source && onRename && !D10 ? (
            <AttachmentRenameButton
              type="button"
              onClick={K10}
              aria-label={R10({
                id: "GHIVqM",
              })}
              data-tooltip-id="global"
              data-tooltip-content={R10({
                id: "2wxgft",
              })}
            >
              <EditPencilIcon className="h-3.5 w-3.5" />
            </AttachmentRenameButton>
          ) : null}
          {showDownload ? (
            <AttachmentDownloadButton
              type="button"
              onClick={() =>
                X10({
                  blobURL,
                })
              }
              aria-label={R10({
                id: "ueLv9s",
              })}
              data-tooltip-id="global"
              data-tooltip-content={R10({
                id: "mzI_c-",
              })}
            >
              <DownloadIcon className="h-4 w-4" />
            </AttachmentDownloadButton>
          ) : null}
          {showPasteAsText &&
          onPasteAsText &&
          "clipboard" === $10.source &&
          !D10 ? (
            <AttachmentPasteAsTextButton type="button" onClick={onPasteAsText}>
              <Trans id="U42vrt" />
            </AttachmentPasteAsTextButton>
          ) : null}
        </div>
        <div className="mt-0.5 truncate text-xs leading-5 text-slate-500 dark:text-slate-400">
          {error ? (
            value2
          ) : (
            <ReactJsxRuntime.Fragment>
              <span>
                {H10 ||
                  (P10
                    ? R10({
                        id: "hG89Ed",
                      })
                    : R10({
                        id: "J2eKUI",
                      }))}
              </span>
              {null != $10.size ? (
                <ReactJsxRuntime.Fragment>
                  {" · "}
                  {formatBytes($10.size)}
                </ReactJsxRuntime.Fragment>
              ) : null != $10.characters ? (
                <ReactJsxRuntime.Fragment>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="IPXOXm"
                    values={{
                      0: $10.characters,
                    }}
                  />
                </ReactJsxRuntime.Fragment>
              ) : null}
              {$10.numPages ? (
                <ReactJsxRuntime.Fragment>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="_9PDMB"
                    values={{
                      0: $10.numPages,
                    }}
                  />
                </ReactJsxRuntime.Fragment>
              ) : null}
            </ReactJsxRuntime.Fragment>
          )}
          {showEstimatedCost && $10.estimatedTokens ? (
            <ReactJsxRuntime.Fragment>
              {" "}
              {"·"}{" "}
              <Trans
                id="G1lxoh"
                values={{
                  0: $10.estimatedTokens,
                }}
              />
              {Y10 ? (
                <span>
                  {" ($"}
                  {Y10})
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
          data-tooltip-content={R10({
            id: "YAbrGo",
          })}
        >
          <WarningTriangleIcon className="h-4 w-4" />
        </span>
      ) : C10 ? (
        <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
      ) : null}
      {onRemove ? (
        <AttachmentRemoveButton
          type="button"
          onClick={onRemove}
          aria-label={R10({
            id: "HLazKQ",
            values: {
              name: V10,
            },
          })}
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </AttachmentRemoveButton>
      ) : null}
    </div>
  );
}
