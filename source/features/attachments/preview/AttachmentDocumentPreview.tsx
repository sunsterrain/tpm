import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { DocumentPreviewView } from "./DocumentPreviewView.tsx";
import { HtmlBlobPreviewFrame } from "./HtmlBlobPreviewFrame.tsx";
import { TextBlobPreview } from "./TextBlobPreview.tsx";
import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";

import type { RefObject } from "react";

interface AttachmentDocumentPreviewProps {
  title: string;
  blob: Blob | null;
  preview: any;
  rendererFormat: boolean;
  language: string;
  isMarkdown: boolean;
  isSourceView: boolean;
  isHtmlPreview: boolean;
  pdfViewerRef: RefObject<any>;
  loadStatus: string;
  onLoad: () => void;
  onError: (...args: any[]) => void;
  handleDocumentPreviewLoad: (count: number | undefined) => void;
  handlePageChange: (page: number | undefined) => void;
}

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
  pdfViewerRef,
  loadStatus,
  onLoad,
  onError,
  handleDocumentPreviewLoad,
  handlePageChange,
}: AttachmentDocumentPreviewProps) {
  return (
    <div className="flex flex-col flex-1 relative min-h-0 bg-slate-100 dark:bg-zinc-800">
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
        <HtmlBlobPreviewFrame blob={blob} name={title} onLoad={onLoad} />
      ) : null}
      {rendererFormat && preview ? (
        <DocumentPreviewView
          ref={pdfViewerRef}
          src={preview}
          title={i18n._("{name} preview", {
            name: title,
          })}
          blob={blob}
          onLoad={handleDocumentPreviewLoad}
          onPageChange={handlePageChange}
          onError={onError}
          key={preview}
        />
      ) : null}
      {loadStatus === "loading" ? (
        <div
          className="flex items-center justify-center gap-2 absolute text-sm bg-slate-100 inset-0 dark:bg-zinc-800"
          role="status"
        >
          <LoadingSpinner />
          <Trans id="Loading preview…" />
        </div>
      ) : null}
    </div>
  );
}
