import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";

import { TextBlobPreview } from "./TextBlobPreview.jsx";
import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";

import { Stack } from "../../../shared/ui/Stack.jsx";

import { LoadingPreviewRow } from "./AttachmentViewerPanelElements.jsx";

/** Shows a document as source text, as a web page or in its own viewer. */
export function AttachmentDocumentPreview({
  title,
  blob,
  preview,
  rendererFormat,
  language,
  isMarkdown,
  isSourceView,
  isHtmlPreview,
  BlobNameView,
  DocumentPreviewView,
  pdfViewerRef,
  loadStatus,
  onLoad,
  onError,
  handleDocumentPreviewLoad,
  handlePageChange,
}) {
  return (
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
      {isHtmlPreview && blob ? <BlobNameView blob={blob} name={title} onLoad={onLoad} /> : null}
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
  );
}
