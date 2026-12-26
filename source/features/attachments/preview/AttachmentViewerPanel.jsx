import { AttachmentViewerTitle } from "./AttachmentViewerTitle.jsx";
import { AttachmentPageNavigation } from "./AttachmentPageNavigation.jsx";
import { AttachmentPreviewUnavailable } from "./AttachmentPreviewUnavailable.jsx";

import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";

import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";
import { BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS } from "../../../shared/ui/TabButtonStyles.js";

import { Stack } from "../../../shared/ui/Stack.jsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import {
  AttachmentErrorMessage,
  AttachmentToolbar,
  AttachmentViewerSplit,
} from "./AttachmentViewerPanelElements.jsx";

import {
  AttachmentSourceToggle,
  DownloadAttachmentButton,
  OpenAttachmentInNewTabLink,
} from "./AttachmentToolbarButtons.jsx";
import { AttachmentImagePreview, AttachmentPlayerPreview } from "./AttachmentMediaPreview.jsx";
import { AttachmentDocumentPreview } from "./AttachmentDocumentPreview.jsx";

export function AttachmentViewerPanel({
  title,
  fileTypeLabel,
  isImageAttachmentResult,
  metadata,
  isPDF,
  totalPages,
  isPresentation,
  pageCount,
  pageNumber,
  pdfViewerRef,
  hasSourceView,
  loadStatus,
  setIsSourceShown,
  isSourceShown,
  href,
  isFileLoaded,
  downloadAttachment,
  isDownloading,
  onClose,
  downloadFailed,
  loading,
  isAudioOrVideo,
  src,
  classifyPreviewFormatResult,
  setDownloadFailed,
  previewFormat,
  onError,
  isSourceView,
  blob,
  isMarkdown,
  language,
  onLoad,
  isHtmlPreview,
  BlobNameView,
  rendererFormat,
  preview,
  DocumentPreviewView,
  handleDocumentPreviewLoad,
  handlePageChange,
  attachment,
}) {
  return (
    <AttachmentViewerSplit
      data-element-id="attachment-viewer-panel"
      aria-label={i18n._({
        id: "di2vMr" /* Attachment viewer */,
      })}
    >
      <AttachmentToolbar>
        <AttachmentViewerTitle
          title={title}
          fileTypeLabel={fileTypeLabel}
          isImageAttachmentResult={isImageAttachmentResult}
          metadata={metadata}
          isPDF={isPDF}
          totalPages={totalPages}
          isPresentation={isPresentation}
          pageCount={pageCount}
        />
        {pageCount ? (
          <AttachmentPageNavigation
            isPresentation={isPresentation}
            pageNumber={pageNumber}
            pdfViewerRef={pdfViewerRef}
            pageCount={pageCount}
          />
        ) : null}
        {hasSourceView && loadStatus !== "error" ? (
          <AttachmentSourceToggle
            isSourceShown={isSourceShown}
            setIsSourceShown={setIsSourceShown}
          />
        ) : null}
        {href ? <OpenAttachmentInNewTabLink href={href} /> : null}
        {isFileLoaded ? (
          <DownloadAttachmentButton
            downloadAttachment={downloadAttachment}
            isDownloading={isDownloading}
          />
        ) : null}
        <button
          data-element-id="attachment-viewer-close-button"
          type="button"
          onClick={onClose}
          aria-label={i18n._({
            id: "UHaz0_" /* Close attachment panel */,
          })}
          className={joinClassNames(BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS, "w-9 shrink-0")}
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </AttachmentToolbar>
      {downloadFailed ? (
        <AttachmentErrorMessage role="alert">
          <Trans id="08z0rD" /* Unable to load this attachment. Please try again. */ />
        </AttachmentErrorMessage>
      ) : null}
      {loading ? (
        <Stack
          role="status"
          layout="row"
          minHeightZero
          grow
          align="center"
          justify="center"
          gap="2"
          fill="slateMist"
          textSize="sm"
          extraClassName="dark:bg-zinc-800"
        >
          <LoadingSpinner />
          <Trans id="nSgEqx" /* Loading preview… */ />
        </Stack>
      ) : isFileLoaded &&
        loadStatus !== "error" &&
        (isImageAttachmentResult || isAudioOrVideo ? src : classifyPreviewFormatResult) ? (
        isImageAttachmentResult ? (
          <AttachmentImagePreview
            src={src}
            alt={metadata.alt || title}
            onError={() => setDownloadFailed(true)}
          />
        ) : isAudioOrVideo ? (
          <AttachmentPlayerPreview src={src} previewFormat={previewFormat} onError={onError} />
        ) : (
          <AttachmentDocumentPreview
            title={title}
            blob={blob}
            preview={preview}
            rendererFormat={rendererFormat}
            language={language}
            isMarkdown={isMarkdown}
            isSourceView={isSourceView}
            isHtmlPreview={isHtmlPreview}
            BlobNameView={BlobNameView}
            DocumentPreviewView={DocumentPreviewView}
            pdfViewerRef={pdfViewerRef}
            loadStatus={loadStatus}
            onLoad={onLoad}
            onError={onError}
            handleDocumentPreviewLoad={handleDocumentPreviewLoad}
            handlePageChange={handlePageChange}
          />
        )
      ) : (
        <AttachmentPreviewUnavailable
          attachment={attachment}
          title={title}
          fileTypeLabel={fileTypeLabel}
          metadata={metadata}
          isFileLoaded={isFileLoaded}
          loadStatus={loadStatus}
          downloadAttachment={downloadAttachment}
          isDownloading={isDownloading}
        />
      )}
    </AttachmentViewerSplit>
  );
}
