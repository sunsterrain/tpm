import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { formatBytes } from "../../ChatUtilities.jsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../components/ui/Button.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { AttachmentRemoveButton } from "../../components/Attachments/AttachmentRemoveButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function AttachmentItem({
  attachmentFile,
  metadata: $10,
  fullWidth,
  isMissing,
  loading,
  F10,
  ProgressNameView,
  uploadProgress,
  name,
  R10,
  onViewAttachment,
  error,
  isMissing2,
  isImageAttachmentResult,
  D10,
  inputRef,
  metadataName,
  setText,
  handleBlur,
  handleKeyDown,
  onRename,
  handleGlobal,
  showDownload,
  handleAppendChild,
  blobURL,
  showPasteAsText,
  onPasteAsText,
  value2,
  fileTypeLabel,
  showEstimatedCost,
  Y10,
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
        isMissing &&
          "hover:border-slate-300 hover:bg-slate-50 dark:hover:border-white/25 dark:hover:bg-white/10",
      )}
    >
      {loading && F10 ? (
        <ProgressNameView
          progress={uploadProgress}
          name={name}
          borderRadius={12}
        />
      ) : null}
      {isMissing ? (
        <Button
          data-element-id="attachment-view-button"
          type="button"
          aria-label={R10({
            id: "9_euHO" /* View {name} */,
            values: {
              name,
            },
          })}
          onClick={() =>
            onViewAttachment({
              attachment: attachmentFile,
            })
          }
          rounded="xl"
          position="absolute"
          outlineOffset
          ring
          className="inset-0 z-10 focus-visible:outline-2 focus-visible:outline-blue-500"
        />
      ) : null}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400">
        {loading ? (
          <LoadingSpinner className="h-5 w-5" />
        ) : error ? (
          <WarningTriangleIcon className="h-5 w-5 text-amber-500" />
        ) : isMissing2 ? (
          <img
            src={isMissing2}
            alt={""}
            className={joinClassNames(
              "h-full w-full",
              isImageAttachmentResult ? "object-cover" : "object-contain p-1",
            )}
          />
        ) : (
          <AttachmentTypeIcon attachment={attachmentFile} className="h-6 w-6" />
        )}
      </div>
      <Stack minZero grow>
        <Row minZero gap="1">
          {D10 ? (
            <input
              data-element-id="attachment-name-input"
              ref={inputRef}
              value={metadataName}
              type="text"
              aria-label={R10({
                id: "wjocwa" /* Attachment name */,
              })}
              onChange={(event) => setText(event.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              className="min-w-0 w-full rounded border border-slate-300 bg-transparent px-1 py-0.5 text-sm outline-none focus:border-blue-500 dark:border-slate-600"
            />
          ) : (
            <Text
              truncate
              scale="sm"
              weight="medium"
              className="leading-5"
              title={name}
            >
              {name}
            </Text>
          )}
          {$10.source === "clipboard" && onRename && !D10 ? (
            <button
              data-element-id="attachment-rename-button"
              type="button"
              onClick={handleGlobal}
              aria-label={R10({
                id: "GHIVqM" /* Rename attachment */,
              })}
              data-tooltip-id="global"
              data-tooltip-content={R10({
                id: "2wxgft" /* Rename */,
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
                handleAppendChild({
                  blobURL,
                })
              }
              aria-label={R10({
                id: "ueLv9s" /* Download attachment */,
              })}
              data-tooltip-id="global"
              data-tooltip-content={R10({
                id: "mzI_c-" /* Download */,
              })}
              className="ms-1 shrink-0 text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <DownloadIcon className="h-4 w-4" />
            </button>
          ) : null}
          {showPasteAsText &&
          onPasteAsText &&
          $10.source === "clipboard" &&
          !D10 ? (
            <LinkButton
              data-element-id="attachment-paste-as-text-button"
              type="button"
              onClick={onPasteAsText}
              variant="linkSoft"
              weight="medium"
              scale="xs"
              wrap="nowrap"
              noShrink
              position="relative"
              className="z-20"
            >
              <Trans id="U42vrt" /* Paste as text */ />
            </LinkButton>
          ) : null}
        </Row>
        <div className="mt-0.5 truncate text-xs leading-5 text-slate-500 dark:text-slate-400">
          {error ? (
            value2
          ) : (
            <>
              <span>
                {fileTypeLabel ||
                  (isImageAttachmentResult
                    ? R10({
                        id: "hG89Ed" /* Image */,
                      })
                    : R10({
                        id: "J2eKUI" /* File */,
                      }))}
              </span>
              {$10.size != null ? (
                <>
                  {" · "}
                  {formatBytes($10.size)}
                </>
              ) : $10.characters != null ? (
                <>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="IPXOXm"
                    /* {0} characters */ values={{
                      0: $10.characters,
                    }}
                  />
                </>
              ) : null}
              {$10.numPages ? (
                <>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="_9PDMB"
                    /* {0} pages */ values={{
                      0: $10.numPages,
                    }}
                  />
                </>
              ) : null}
            </>
          )}
          {showEstimatedCost && $10.estimatedTokens ? (
            <>
              {" "}
              {"·"}{" "}
              <Trans
                id="G1lxoh"
                /* ~{0} tokens */ values={{
                  0: $10.estimatedTokens,
                }}
              />
              {Y10 ? (
                <span>
                  {" ($"}
                  {Y10})
                </span>
              ) : null}
            </>
          ) : null}
        </div>
      </Stack>
      {showError ? (
        <Text
          position="relative"
          className="z-20"
          noShrink
          extraClassName="text-amber-500"
          data-tooltip-id="global"
          data-tooltip-content={R10({
            id: "YAbrGo" /* This attachment is not synced to the cloud */,
          })}
        >
          <WarningTriangleIcon className="h-4 w-4" />
        </Text>
      ) : isMissing ? (
        <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
      ) : null}
      {onRemove ? (
        <AttachmentRemoveButton
          type="button"
          onClick={onRemove}
          aria-label={R10({
            id: "HLazKQ" /* Remove {name} */,
            values: {
              name,
            },
          })}
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </AttachmentRemoveButton>
      ) : null}
    </div>
  );
}
