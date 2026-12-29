import { Button } from "../../../shared/ui/Button.tsx";
import { AttachmentViewerTitle } from "./AttachmentViewerTitle.tsx";
import { AttachmentPageNavigation } from "./AttachmentPageNavigation.tsx";
import { AttachmentPreviewUnavailable } from "./AttachmentPreviewUnavailable.tsx";

import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";

import { Stack } from "../../../shared/ui/Stack.tsx";

import {
  AttachmentErrorMessage,
  AttachmentToolbar,
  AttachmentViewerSplit,
} from "./AttachmentViewerPanelElements.tsx";

import {
  AttachmentSourceToggle,
  DownloadAttachmentButton,
  OpenAttachmentInNewTabLink,
} from "./AttachmentToolbarButtons.tsx";
import { AttachmentImagePreview, AttachmentPlayerPreview } from "./AttachmentMediaPreview.tsx";
import { AttachmentDocumentPreview } from "./AttachmentDocumentPreview.tsx";
import type { Attachment, AttachmentMetadata } from "../../../shared/types";
import type {
  Dispatch,
  ElementType,
  Key,
  MouseEventHandler,
  RefObject,
  SetStateAction,
  SyntheticEvent,
} from "react";

interface AttachmentViewerPanelProps {
  title: string;
  fileTypeLabel: any;
  isImageAttachmentResult: boolean;
  metadata: AttachmentMetadata;
  isPDF: boolean;
  totalPages: any;
  isPresentation: boolean;
  pageCount: number;
  pageNumber: number;
  pdfViewerRef: RefObject<HTMLDivElement | null>;
  hasSourceView: boolean;
  loadStatus: string;
  setIsSourceShown: Dispatch<SetStateAction<boolean>>;
  isSourceShown: boolean;
  href: string | null;
  isFileLoaded: boolean;
  downloadAttachment: MouseEventHandler<HTMLButtonElement>;
  isDownloading: boolean;
  onClose?: MouseEventHandler<HTMLButtonElement>;
  downloadFailed: boolean;
  loading: boolean;
  isAudioOrVideo: boolean;
  src: string | undefined;
  classifyPreviewFormatResult: any;
  setDownloadFailed: Dispatch<SetStateAction<boolean>>;
  previewFormat: any;
  onError: (event: SyntheticEvent<any>) => void;
  isSourceView: boolean;
  blob: Blob | null;
  isMarkdown: boolean;
  language: string;
  onLoad: () => void;
  isHtmlPreview: boolean;
  BlobNameView: ElementType<any>;
  rendererFormat: boolean;
  preview: Key;
  DocumentPreviewView: ElementType<any>;
  handleDocumentPreviewLoad: any;
  handlePageChange: Dispatch<SetStateAction<number>>;
  attachment: Attachment | undefined;
}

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
}: AttachmentViewerPanelProps) {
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
        <Button
          data-element-id="attachment-viewer-close-button"
          type="button"
          onClick={onClose}
          aria-label={i18n._({
            id: "UHaz0_" /* Close attachment panel */,
          })}
          variant="tabBase"
          tabState="idle"
          noShrink
          w="9"
        >
          <CloseIcon size="5" />
        </Button>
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
