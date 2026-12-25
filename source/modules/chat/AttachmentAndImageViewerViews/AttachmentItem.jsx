import { CloseIcon } from "../../icons/CloseIcon.jsx";

import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { formatBytes } from "../../ChatUtilities.jsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.jsx";
import { Trans } from "@lingui/react";

import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";

import { AttachmentRemoveButton } from "../../components/Attachments/AttachmentRemoveButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";

import { AttachmentChevron } from "../../components/icons/AttachmentChevron.jsx";
import { CardTitle } from "../../components/text/CardTitle.jsx";
import {
  AttachmentDownloadButton,
  AttachmentFileTile,
  AttachmentItemFrame,
  AttachmentNameInput,
  AttachmentPasteAsText,
  AttachmentRenameButton,
  AttachmentViewButton,
  AttachmentWarningMark,
  CharactersCard,
} from "./AttachmentItemElements.jsx";
export function AttachmentItem({
  attachmentFile,
  metadata,
  fullWidth,
  isViewable,
  loading,
  hasProgress,
  ProgressNameView,
  uploadProgress,
  name,
  _,
  onViewAttachment,
  error,
  thumbnailSrc,
  isImageAttachmentResult,
  isRenaming,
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
  errorContent,
  fileTypeLabel,
  showEstimatedCost,
  Y10: estimatedCost,
  showError,
  onRemove,
}) {
  return (
    <AttachmentItemFrame
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || metadata.localBlobID}
      className={joinClassNames(
        "group/attachment dark:border-white/15",
        fullWidth ? "w-full" : "w-72",
        isViewable &&
          "hover:border-slate-300 hover:bg-slate-50 dark:hover:border-white/25 dark:hover:bg-white/10",
      )}
    >
      {loading && hasProgress ? (
        <ProgressNameView
          progress={uploadProgress}
          name={name}
          borderRadius={12}
        />
      ) : null}
      {isViewable ? (
        <AttachmentViewButton
          data-element-id="attachment-view-button"
          type="button"
          aria-label={_({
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
        />
      ) : null}
      <AttachmentFileTile>
        {loading ? (
          <LoadingSpinner className="h-5 w-5" />
        ) : error ? (
          <WarningTriangleIcon className="h-5 w-5 text-amber-500" />
        ) : thumbnailSrc ? (
          <img
            src={thumbnailSrc}
            alt={""}
            className={joinClassNames(
              "h-full w-full",
              isImageAttachmentResult ? "object-cover" : "object-contain p-1",
            )}
          />
        ) : (
          <AttachmentTypeIcon attachment={attachmentFile} className="h-6 w-6" />
        )}
      </AttachmentFileTile>
      <Stack minZero grow>
        <Row minZero gap="1">
          {isRenaming ? (
            <AttachmentNameInput
              data-element-id="attachment-name-input"
              ref={inputRef}
              value={metadataName}
              type="text"
              aria-label={_({
                id: "wjocwa" /* Attachment name */,
              })}
              onChange={(event) => setText(event.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
            />
          ) : (
            <CardTitle title={name}>{name}</CardTitle>
          )}
          {metadata.source === "clipboard" && onRename && !isRenaming ? (
            <AttachmentRenameButton
              data-element-id="attachment-rename-button"
              type="button"
              onClick={handleGlobal}
              aria-label={_({
                id: "GHIVqM" /* Rename attachment */,
              })}
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "2wxgft" /* Rename */,
              })}
            >
              <EditPencilIcon className="h-3.5 w-3.5" />
            </AttachmentRenameButton>
          ) : null}
          {showDownload ? (
            <AttachmentDownloadButton
              data-element-id="attachment-download-button"
              type="button"
              onClick={() =>
                handleAppendChild({
                  blobURL,
                })
              }
              aria-label={_({
                id: "ueLv9s" /* Download attachment */,
              })}
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "mzI_c-" /* Download */,
              })}
            >
              <DownloadIcon className="h-4 w-4" />
            </AttachmentDownloadButton>
          ) : null}
          {showPasteAsText &&
          onPasteAsText &&
          metadata.source === "clipboard" &&
          !isRenaming ? (
            <AttachmentPasteAsText
              data-element-id="attachment-paste-as-text-button"
              type="button"
              onClick={onPasteAsText}
            >
              <Trans id="U42vrt" /* Paste as text */ />
            </AttachmentPasteAsText>
          ) : null}
        </Row>
        <CharactersCard>
          {error ? (
            errorContent
          ) : (
            <>
              <span>
                {fileTypeLabel ||
                  (isImageAttachmentResult
                    ? _({
                        id: "hG89Ed" /* Image */,
                      })
                    : _({
                        id: "J2eKUI" /* File */,
                      }))}
              </span>
              {metadata.size != null ? (
                <>
                  {" · "}
                  {formatBytes(metadata.size)}
                </>
              ) : metadata.characters != null ? (
                <>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="IPXOXm"
                    /* {0} characters */ values={{
                      0: metadata.characters,
                    }}
                  />
                </>
              ) : null}
              {metadata.numPages ? (
                <>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="_9PDMB"
                    /* {0} pages */ values={{
                      0: metadata.numPages,
                    }}
                  />
                </>
              ) : null}
            </>
          )}
          {showEstimatedCost && metadata.estimatedTokens ? (
            <>
              {" "}
              {"·"}{" "}
              <Trans
                id="G1lxoh"
                /* ~{0} tokens */ values={{
                  0: metadata.estimatedTokens,
                }}
              />
              {estimatedCost ? (
                <span>
                  {" ($"}
                  {estimatedCost})
                </span>
              ) : null}
            </>
          ) : null}
        </CharactersCard>
      </Stack>
      {showError ? (
        <AttachmentWarningMark
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "YAbrGo" /* This attachment is not synced to the cloud */,
          })}
        >
          <WarningTriangleIcon className="h-4 w-4" />
        </AttachmentWarningMark>
      ) : isViewable ? (
        <AttachmentChevron />
      ) : null}
      {onRemove ? (
        <AttachmentRemoveButton
          type="button"
          onClick={onRemove}
          aria-label={_({
            id: "HLazKQ" /* Remove {name} */,
            values: {
              name,
            },
          })}
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </AttachmentRemoveButton>
      ) : null}
    </AttachmentItemFrame>
  );
}
