import { AttachmentViewerTitle } from "./AttachmentViewerTitle.jsx";
import { AttachmentPageNavigation } from "./AttachmentPageNavigation.jsx";
import { AttachmentPreviewUnavailable } from "./AttachmentPreviewUnavailable.jsx";

import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { DownloadIcon } from "../../../shared/icons/DownloadIcon.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { ArrowUpRightIcon } from "../../../shared/icons/ArrowUpRightIcon.jsx";
import { CodeFileIcon } from "../../../shared/icons/CodeFileIcon.jsx";
import { EyeIcon } from "../../../shared/icons/EyeIcon.jsx";

import { TextBlobPreview } from "./TextBlobPreview.jsx";
import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";
import { BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS } from "../../../shared/ui/TabButtonStyles.js";
import { FILE_FORMAT } from "../FileFormatAndMimeUtilities.js";

import { Stack } from "../../../shared/ui/Stack.jsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Anchor } from "../../../shared/ui/Anchor.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import {
  AttachmentErrorMessage,
  AttachmentToolbar,
  AttachmentViewerSplit,
  LoadingPreviewRow,
} from "./AttachmentViewerPanelElements.jsx";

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
  openPreview,
  isGlobalViewerOpen,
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
          <button
            data-element-id="attachment-viewer-source-toggle-button"
            type="button"
            onClick={() => setIsSourceShown((wasShown) => !wasShown)}
            aria-pressed={isSourceShown}
            aria-label={
              isSourceShown
                ? i18n._({
                    id: "fsyAH8" /* Show preview */,
                  })
                : i18n._({
                    id: "Y6SK9K" /* Show source */,
                  })
            }
            data-tooltip-id="global"
            data-tooltip-content={
              isSourceShown
                ? i18n._({
                    id: "fsyAH8" /* Show preview */,
                  })
                : i18n._({
                    id: "Y6SK9K" /* Show source */,
                  })
            }
            className={joinClassNames(BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS, "w-9 shrink-0")}
          >
            {isSourceShown ? <EyeIcon className="h-4 w-4" /> : <CodeFileIcon className="h-4 w-4" />}
          </button>
        ) : null}
        {href ? (
          <>
            <Anchor
              data-element-id="attachment-viewer-open-new-tab-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={i18n._({
                id: "Alx2_L" /* Open in new tab */,
              })}
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "Alx2_L" /* Open in new tab */,
              })}
              noShrink
              w="9"
              className={joinClassNames(BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS)}
            >
              <ArrowUpRightIcon className="h-4 w-4" />
            </Anchor>
          </>
        ) : null}
        {isFileLoaded ? (
          <Button
            data-element-id="attachment-viewer-download-button"
            type="button"
            onClick={openPreview}
            disabled={isGlobalViewerOpen}
            aria-label={i18n._({
              id: "ueLv9s" /* Download attachment */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "mzI_c-" /* Download */,
            })}
            noShrink
            fadedWhenDisabled
            w="9"
            className={joinClassNames(BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS)}
          >
            {isGlobalViewerOpen ? (
              <LoadingSpinner className="h-4 w-4" />
            ) : (
              <DownloadIcon className="h-4 w-4" />
            )}
          </Button>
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
          <Stack
            layout="row"
            minHeightZero
            grow
            align="center"
            justify="center"
            overflow="auto"
            fill="slateMist"
            padding="4"
            extraClassName="dark:bg-zinc-800"
          >
            <img
              src={src}
              alt={metadata.alt || title}
              onError={() => setDownloadFailed(true)}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
          </Stack>
        ) : isAudioOrVideo ? (
          <Stack
            layout="row"
            minHeightZero
            grow
            align="center"
            justify="center"
            overflow="auto"
            fill="slateMist"
            padding="4"
            extraClassName="dark:bg-zinc-800"
          >
            {previewFormat === FILE_FORMAT.AUDIO ? (
              <audio
                data-element-id="attachment-viewer-audio"
                controls={true}
                src={src}
                onError={onError}
                className="w-full max-w-md"
              />
            ) : (
              <video
                data-element-id="attachment-viewer-video"
                controls={true}
                playsInline={true}
                src={src}
                onError={onError}
                className="max-h-full max-w-full rounded-lg bg-black"
              />
            )}
          </Stack>
        ) : (
          <Stack
            layout="column"
            grow
            position="relative"
            minHeightZero
            fill="slateMist"
            className="dark:bg-zinc-800"
          >
            {isSourceView && blob ? (
              <TextBlobPreview
                blob={blob}
                isMarkdown={isMarkdown}
                language={language}
                onLoad={onLoad}
                onError={onError}
                key={language || (isMarkdown ? "markdown" : "text")}
              />
            ) : null}
            {isHtmlPreview && blob ? (
              <BlobNameView blob={blob} name={title} onLoad={onLoad} />
            ) : null}
            {rendererFormat && preview ? (
              <DocumentPreviewView
                ref={pdfViewerRef}
                src={preview}
                title={i18n._({
                  id: "KmmyNb" /* {name} preview */,
                  values: {
                    name: title,
                  },
                })}
                blob={blob}
                onLoad={handleDocumentPreviewLoad}
                onPageChange={handlePageChange}
                onError={onError}
                key={preview}
              />
            ) : null}
            {loadStatus === "loading" ? (
              <LoadingPreviewRow role="status">
                <LoadingSpinner />
                <Trans id="nSgEqx" /* Loading preview… */ />
              </LoadingPreviewRow>
            ) : null}
          </Stack>
        )
      ) : (
        <AttachmentPreviewUnavailable
          attachment={attachment}
          title={title}
          fileTypeLabel={fileTypeLabel}
          metadata={metadata}
          isFileLoaded={isFileLoaded}
          loadStatus={loadStatus}
          openPreview={openPreview}
          isGlobalViewerOpen={isGlobalViewerOpen}
        />
      )}
    </AttachmentViewerSplit>
  );
}
