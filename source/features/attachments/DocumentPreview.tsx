import { Box } from "../../shared/ui/Box.tsx";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { AttachmentViewerPanel } from "./preview/AttachmentViewerPanel.tsx";
import { i18n } from "@lingui/core";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAttachmentBlobUrl } from "./AttachmentBlobUrlHook.tsx";
import {
  FILE_FORMAT,
  classifyPreviewFormat,
  isImageAttachment,
  getFileTypeLabel,
  hasCodeExtension,
} from "./FileFormatAndMimeUtilities.ts";
import { DocumentPreviewView } from "./preview/DocumentPreviewView.tsx";
import type { Attachment } from "../../shared/types";
import type { MouseEventHandler, ReactEventHandler } from "react";

interface HtmlBlobPreviewFrameProps {
  blob?: BlobPart;
  name?: string;
  onLoad?: ReactEventHandler<any>;
}

function HtmlBlobPreviewFrame({ blob, name, onLoad }: HtmlBlobPreviewFrameProps) {
  const [previewURL, setPreviewURL] = useState<string | null>(null);
  useEffect(() => {
    const objectUrl = URL.createObjectURL(
      new Blob([blob!], {
        type: "text/html",
      }),
    );
    setPreviewURL(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);
  if (previewURL) {
    return (
      <Box
        as="iframe"
        src={previewURL}
        title={i18n._({
          id: "KmmyNb" /* {name} preview */,
          values: {
            name,
          },
        })}
        sandbox="allow-scripts allow-modals"
        onLoad={onLoad}
        fullWidth
        grow
        minHeightZero
        fill="white"
        borderWidth="0"
      />
    );
  }
  return null;
}

const PREVIEW_BUILDERS: Record<string, any> = {
  [FILE_FORMAT.PDF]: () =>
    fetch("/payloads/292831.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  [FILE_FORMAT.PPTX]: () =>
    fetch("/payloads/536132.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  [FILE_FORMAT.DOCX]: () =>
    fetch("/payloads/752438.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  [FILE_FORMAT.SPREADSHEET]: () =>
    fetch("/payloads/956945.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
};

async function buildPreviewDocument(previewSource: any) {
  const { default: renderPreview } = await PREVIEW_BUILDERS[previewSource]();
  const randomToken = Array.from(crypto.getRandomValues(new Uint8Array(16)), (item) =>
    item.toString(16).padStart(2, "0"),
  ).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${randomToken}'; worker-src blob:; style-src 'unsafe-inline'; img-src blob: data:; font-src blob: data:; base-uri 'none'; form-action 'none'"></head><body><script type="application/json" id="viewer-bundle">${JSON.stringify(renderPreview).replace(/</g, "\\u003c")}</script><script nonce="${randomToken}">{ const script = document.createElement('script'); script.nonce = '${randomToken}'; script.textContent = JSON.parse(document.getElementById('viewer-bundle').textContent); document.body.append(script); }</script></body></html>`;
}

const previewURLs = new Map();
const HIGHLIGHT_LANGUAGES: Record<string, any> = {
  [FILE_FORMAT.HTML]: "markup",
  [FILE_FORMAT.MARKDOWN]: "markdown",
};

const TEXT_PREVIEW_FORMATS = new Set([FILE_FORMAT.TEXT, FILE_FORMAT.CODE, FILE_FORMAT.MARKDOWN]);

async function fetchDocumentBlob({
  url,
  signal,
}: {
  url: string | undefined;
  signal?: AbortSignal;
}) {
  const response = await fetch(url!, {
    signal,
  });
  if (!response.ok) throw Error("Failed to load attachment");
  return await response.blob();
}

interface GetLanguageInput {
  attachment: Attachment | undefined;
  format: any;
  isSourceView: boolean;
}

function getLanguage({ attachment, format, isSourceView }: GetLanguageInput) {
  if (isSourceView) {
    return HIGHLIGHT_LANGUAGES[format];
  }
  if (format === FILE_FORMAT.CODE) {
    return hasCodeExtension(attachment!);
  }
  return null;
}

function getDocumentPreviewURL(previewSource: any) {
  if (!previewURLs.has(previewSource)) {
    const previewURLPromise = buildPreviewDocument(previewSource).then((result) =>
      URL.createObjectURL(
        new Blob([result], {
          type: "text/html",
        }),
      ),
    );
    previewURLPromise.catch(() => previewURLs.delete(previewSource));
    previewURLs.set(previewSource, previewURLPromise);
  }
  return previewURLs.get(previewSource);
}

interface DocumentPreviewProps {
  attachment?: Attachment;
  onClose?: MouseEventHandler<HTMLButtonElement>;
}

function DocumentPreview({ attachment, onClose }: DocumentPreviewProps) {
  const { blobURL, error, loading } = useAttachmentBlobUrl(attachment);
  const url = blobURL || attachment!.metadata?.base64;
  const pdfViewerRef = useRef<HTMLDivElement | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<any>(null);
  const [href, setHref] = useState<string | null>(null);
  const [downloadFailed, setDownloadFailed] = useState(false);
  const [loadStatus, setLoadStatus] = useState("loading");
  const [isDownloading, setIsDownloading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const previewFormat = classifyPreviewFormat(attachment!);
  const [isSourceShown, setIsSourceShown] = useState(false);
  const isPDF = previewFormat === FILE_FORMAT.PDF;
  const isPresentation = previewFormat === FILE_FORMAT.PPTX;
  const isImage = isImageAttachment(attachment!);
  const fileTypeLabel = getFileTypeLabel(attachment!);
  const documentTitle =
    attachment!.metadata?.name ||
    (isImage
      ? i18n._({
          id: "kH-aRv" /* Image attachment */,
        })
      : i18n._({
          id: "UY1vmE" /* Attachment */,
        }));
  const metadata = attachment!.metadata || {};
  const totalPages = pageCount || metadata.numPages;
  const isFileLoaded = !loading && !error && !!url;
  const loadedFormat = isFileLoaded ? previewFormat : null;
  const rendererFormat = Object.hasOwn(PREVIEW_BUILDERS, loadedFormat) ? loadedFormat : null;
  const isAudioOrVideo = previewFormat === FILE_FORMAT.AUDIO || previewFormat === FILE_FORMAT.VIDEO;
  const isDocument = !!loadedFormat && !isImage && !isAudioOrVideo;
  const hasSourceView = !!HIGHLIGHT_LANGUAGES[loadedFormat];
  const isSourceView = hasSourceView && isSourceShown;
  const isHtmlPreview = loadedFormat === FILE_FORMAT.HTML && !isSourceView;
  const isTextPreview = isSourceView || TEXT_PREVIEW_FORMATS.has(loadedFormat);
  const isMarkdown = loadedFormat === FILE_FORMAT.MARKDOWN && !isSourceView;
  const language = getLanguage({
    attachment,
    format: loadedFormat,
    isSourceView,
  });
  const handleDocumentPreviewLoad = useCallback((count: number) => {
    setPageCount(count);
    setLoadStatus("loaded");
  }, []);
  const onError = useCallback(() => setLoadStatus("error"), []);
  const onLoad = useCallback(() => setLoadStatus("loaded"), []);
  const downloadAttachment = async () => {
    setIsDownloading(true);
    setDownloadFailed(false);
    try {
      const documentBlob =
        blob ||
        (await fetchDocumentBlob({
          url,
        }));
      downloadBlob({ blob: documentBlob, fileName: documentTitle });
    } catch (error) {
      console.error("Failed to download attachment:", error);
      setDownloadFailed(true);
    } finally {
      setIsDownloading(false);
    }
  };
  useEffect(() => {
    if (!rendererFormat) return;
    let isCancelled = false;
    getDocumentPreviewURL(rendererFormat).then(
      (result: any) => {
        if (!isCancelled) {
          setPreview(result);
        }
      },
      (error: any) => {
        if (!isCancelled) {
          console.error("Failed to load document viewer:", error);
          setLoadStatus("error");
        }
      },
    );
    return () => {
      isCancelled = true;
    };
  }, [rendererFormat]);
  useEffect(() => {
    let objectURL: any;
    if (!isDocument) return;
    const abortController = new AbortController();
    fetchDocumentBlob({
      url,
      signal: abortController.signal,
    })
      .then((result) => {
        if (!abortController.signal.aborted) {
          setBlob(result);
          if (isPDF) {
            objectURL = URL.createObjectURL(
              new Blob([result], {
                type: "application/pdf",
              }),
            );
            setHref(objectURL);
          }
        }
      })
      .catch((error) => {
        if (!abortController.signal.aborted) {
          console.error("Failed to load attachment:", error);
          setLoadStatus("error");
        }
      });
    return () => {
      abortController.abort();
      if (objectURL) {
        URL.revokeObjectURL(objectURL);
      }
    };
  }, [isDocument, url, isPDF]);
  return (
    <AttachmentViewerPanel
      title={documentTitle}
      fileTypeLabel={fileTypeLabel}
      isImageAttachmentResult={isImage}
      metadata={metadata}
      isPDF={isPDF}
      totalPages={totalPages}
      isPresentation={isPresentation}
      pageCount={pageCount}
      pageNumber={pageNumber}
      pdfViewerRef={pdfViewerRef}
      hasSourceView={hasSourceView}
      loadStatus={loadStatus}
      setIsSourceShown={setIsSourceShown}
      isSourceShown={isSourceShown}
      href={href}
      isFileLoaded={isFileLoaded}
      downloadAttachment={downloadAttachment}
      isDownloading={isDownloading}
      onClose={onClose}
      downloadFailed={downloadFailed}
      loading={loading}
      isAudioOrVideo={isAudioOrVideo}
      src={url}
      classifyPreviewFormatResult={loadedFormat}
      setDownloadFailed={setDownloadFailed}
      previewFormat={previewFormat}
      onError={onError}
      isSourceView={isTextPreview}
      blob={blob}
      isMarkdown={isMarkdown}
      language={language}
      onLoad={onLoad}
      isHtmlPreview={isHtmlPreview}
      BlobNameView={HtmlBlobPreviewFrame}
      rendererFormat={rendererFormat}
      preview={preview}
      DocumentPreviewView={DocumentPreviewView}
      handleDocumentPreviewLoad={handleDocumentPreviewLoad}
      handlePageChange={setPageNumber}
      attachment={attachment}
    />
  );
}

export const DocumentPreviewApi = {
  default: DocumentPreview,
};
