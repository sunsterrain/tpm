import { AttachmentViewerPanel } from "./preview/AttachmentViewerPanel.jsx";
import { i18n } from "@lingui/core";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAttachmentBlobUrl } from "./AttachmentBlobUrlHook.jsx";
import {
  FILE_FORMAT,
  classifyPreviewFormat,
  isImageAttachment,
  getFileTypeLabel,
  hasCodeExtension,
} from "./FileFormatAndMimeUtilities.js";
import { DocumentPreviewView } from "./preview/DocumentPreviewView.jsx";

function HtmlBlobPreviewFrame({ blob, name, onLoad }) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    const objectUrl = URL.createObjectURL(
      new Blob([blob], {
        type: "text/html",
      }),
    );
    setSrc(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);
  if (src) {
    return (
      <iframe
        src={src}
        title={i18n._({
          id: "KmmyNb" /* {name} preview */,
          values: {
            name,
          },
        })}
        sandbox="allow-scripts allow-modals"
        onLoad={onLoad}
        className="min-h-0 w-full flex-1 border-0 bg-white"
      />
    );
  }
  return null;
}

const options = {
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

async function buildPreviewDocument(props) {
  const { default: default2 } = await options[props]();
  const joined = Array.from(crypto.getRandomValues(new Uint8Array(16)), (item) =>
    item.toString(16).padStart(2, "0"),
  ).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${joined}'; worker-src blob:; style-src 'unsafe-inline'; img-src blob: data:; font-src blob: data:; base-uri 'none'; form-action 'none'"></head><body><script type="application/json" id="viewer-bundle">${JSON.stringify(default2).replace(/</g, "\\u003c")}</script><script nonce="${joined}">{ const script = document.createElement('script'); script.nonce = '${joined}'; script.textContent = JSON.parse(document.getElementById('viewer-bundle').textContent); document.body.append(script); }</script></body></html>`;
}

const map = new Map();
const HIGHLIGHT_LANGUAGES = {
  [FILE_FORMAT.HTML]: "markup",
  [FILE_FORMAT.MARKDOWN]: "markdown",
};

const TEXT_PREVIEW_FORMATS = new Set([FILE_FORMAT.TEXT, FILE_FORMAT.CODE, FILE_FORMAT.MARKDOWN]);

async function fetchDocumentBlob({ url, signal }) {
  const response = await fetch(url, {
    signal,
  });
  if (!response.ok) throw Error("Failed to load attachment");
  return await response.blob();
}

function getLanguage({ attachment, format, isSourceView }) {
  if (isSourceView) {
    return HIGHLIGHT_LANGUAGES[format];
  }
  if (format === FILE_FORMAT.CODE) {
    return hasCodeExtension(attachment);
  }
  return null;
}

function getDocumentPreviewURL(props) {
  if (!map.has(props)) {
    const list = buildPreviewDocument(props).then((result) =>
      URL.createObjectURL(
        new Blob([result], {
          type: "text/html",
        }),
      ),
    );
    list.catch(() => map.delete(props));
    map.set(props, list);
  }
  return map.get(props);
}

function DocumentPreview({ attachment, onClose }) {
  const { blobURL, error, loading } = useAttachmentBlobUrl(attachment);
  const url = blobURL || attachment.metadata?.base64;
  const pdfViewerRef = useRef(null);
  const [blob, setBlob] = useState(null);
  const [preview, setPreview] = useState(null);
  const [href, setHref] = useState(null);
  const [downloadFailed, setDownloadFailed] = useState(false);
  const [loadStatus, setLoadStatus] = useState("loading");
  const [isGlobalViewerOpen, setIsGlobalViewerOpen] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const classifyPreviewFormatResult = classifyPreviewFormat(attachment);
  const [isSourceShown, setIsSourceShown] = useState(false);
  const matches = classifyPreviewFormatResult === FILE_FORMAT.PDF;
  const isPresentation = classifyPreviewFormatResult === FILE_FORMAT.PPTX;
  const isImageAttachmentResult = isImageAttachment(attachment);
  const fileTypeLabel = getFileTypeLabel(attachment);
  const documentTitle =
    attachment.metadata?.name ||
    (isImageAttachmentResult
      ? i18n._({
          id: "kH-aRv" /* Image attachment */,
        })
      : i18n._({
          id: "UY1vmE" /* Attachment */,
        }));
  const metadata = attachment.metadata || {};
  const totalPages = pageCount || metadata.numPages;
  const isFileLoaded = !loading && !error && !!url;
  const loadedFormat = isFileLoaded ? classifyPreviewFormatResult : null;
  const rendererFormat = Object.hasOwn(options, loadedFormat) ? loadedFormat : null;
  const isAudioOrVideo =
    classifyPreviewFormatResult === FILE_FORMAT.AUDIO ||
    classifyPreviewFormatResult === FILE_FORMAT.VIDEO;
  const isDocument = !!loadedFormat && !isImageAttachmentResult && !isAudioOrVideo;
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
  const handleDocumentPreviewLoad = useCallback((count) => {
    setPageCount(count);
    setLoadStatus("loaded");
  }, []);
  const onError = useCallback(() => setLoadStatus("error"), []);
  const onLoad = useCallback(() => setLoadStatus("loaded"), []);
  const handleGlobal = async () => {
    let objectURL;
    setIsGlobalViewerOpen(true);
    setDownloadFailed(false);
    try {
      const blob2 =
        blob ||
        (await fetchDocumentBlob({
          url,
        }));
      objectURL = URL.createObjectURL(blob2);
      const element = document.createElement("a");
      element.href = objectURL;
      element.download = documentTitle;
      document.body.appendChild(element);
      element.click();
      element.remove();
    } catch (error) {
      console.error("Failed to download attachment:", error);
      setDownloadFailed(true);
    } finally {
      if (objectURL) {
        URL.revokeObjectURL(objectURL);
      }
      setIsGlobalViewerOpen(false);
    }
  };
  useEffect(() => {
    if (!rendererFormat) return;
    let isCancelled = false;
    getDocumentPreviewURL(rendererFormat).then(
      (result) => {
        if (!isCancelled) {
          setPreview(result);
        }
      },
      (error) => {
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
    let objectURL;
    if (!isDocument) return;
    const abortController = new AbortController();
    fetchDocumentBlob({
      url,
      signal: abortController.signal,
    })
      .then((result) => {
        if (!abortController.signal.aborted) {
          setBlob(result);
          if (matches) {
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
  }, [isDocument, url, matches]);
  return (
    <AttachmentViewerPanel
      title={documentTitle}
      fileTypeLabel={fileTypeLabel}
      isImageAttachmentResult={isImageAttachmentResult}
      metadata={metadata}
      matches={matches}
      totalPages={totalPages}
      isPresentation={isPresentation}
      pageCount={pageCount}
      pageNumber={pageNumber}
      pdfViewerRef={pdfViewerRef}
      hasSourceView={hasSourceView}
      loadStatus={loadStatus}
      setIsSourceShown={setIsSourceShown}
      Y10={isSourceShown}
      href={href}
      isFileLoaded={isFileLoaded}
      handleGlobal={handleGlobal}
      value={isGlobalViewerOpen}
      onClose={onClose}
      downloadFailed={downloadFailed}
      loading={loading}
      isAudioOrVideo={isAudioOrVideo}
      src={url}
      classifyPreviewFormatResult={loadedFormat}
      setDownloadFailed={setDownloadFailed}
      classifyPreviewFormatResult2={classifyPreviewFormatResult}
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

export {
  VIEWER_READY_EVENT,
  VIEWER_LOADED_EVENT,
  VIEWER_PAGE_EVENT,
  VIEWER_ERROR_EVENT,
  toPositivePageCount,
  COUNT_VALUE_PLACEHOLDER,
  renderCountFormatCache,
  handleLocaleRenderCount,
  postMessageToIframe,
} from "./documentPreviewHelpers.js";
