import { AttachmentViewerPanel } from "./DocumentPreviewViews/AttachmentViewerPanel.jsx";
import "@lingui/react";
import { i18n } from "@lingui/core";
import { useCallback, useEffect, useRef, useState } from "react";
import "./attachments/AttachmentTypeIcon.jsx";
import "./MathRenderer.jsx";
import "./Highlight.jsx";
import "./MessageRendering.jsx";
import "./ChatUtilities.jsx";
import { useAttachmentBlobUrl } from "./attachments/AttachmentBlobUrlHook.jsx";
import "./ui/ThemedButton.jsx";
import {
  FILE_FORMAT,
  classifyPreviewFormat,
  isImageAttachment,
  getFileTypeLabel,
  hasCodeExtension,
} from "./attachments/FileFormatAndMimeUtilities.jsx";
import "./icons/LoadingSpinner.jsx";
import "./icons/DownloadIcon.jsx";
import "./icons/CloseIcon.jsx";
import "./icons/ArrowUpRightIcon.jsx";
import "./icons/ChevronLeftIcon.jsx";
import "./icons/ChevronRightIcon.jsx";
import "./icons/CodeFileIcon.jsx";
import "./icons/EyeIcon.jsx";
import "./ui/TabButtonStyles.jsx";
const VIEWER_READY_EVENT = "tm-document-viewer-ready";
const VIEWER_LOADED_EVENT = "tm-document-viewer-loaded";
const VIEWER_PAGE_EVENT = "tm-document-viewer-page";
const VIEWER_ERROR_EVENT = "tm-document-viewer-error";
const toPositivePageCount = (pageCount) =>
  Number.isSafeInteger(pageCount) && pageCount > 0 ? pageCount : null;
const COUNT_VALUE_PLACEHOLDER = "{value}";
const renderCountFormatCache = new Map();
function handleLocaleRenderCount({ locale, renderCount }) {
  const pluralRules = new Intl.PluralRules(locale);
  const numberFormat = new Intl.NumberFormat([i18n.locale || "en", "en"]);
  const result = {};
  for (let index = 0; index <= 200; index++) {
    const pluralCategory = pluralRules.select(index);
    if (!result[pluralCategory]) {
      result[pluralCategory] = renderCount(index).replace(
        numberFormat.format(index),
        COUNT_VALUE_PLACEHOLDER,
      );
    }
  }
  return result;
}
const postMessageToIframe = ({ iframe, message, transfer }) =>
  iframe?.contentWindow?.postMessage(message, "*", transfer);
import { createDocumentPreviewView } from "./DocumentPreviewParts/DocumentPreviewView.jsx";
const DocumentPreviewView = createDocumentPreviewView();
function BlobNameView({ blob, name, onLoad }) {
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
import "./DocumentPreviewParts/TextBlobPreview.jsx";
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
async function DocumentPreviewView2(props) {
  const { default: default2 } = await options[props]();
  const joined = Array.from(
    crypto.getRandomValues(new Uint8Array(16)),
    (item) => item.toString(16).padStart(2, "0"),
  ).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${joined}'; worker-src blob:; style-src 'unsafe-inline'; img-src blob: data:; font-src blob: data:; base-uri 'none'; form-action 'none'"></head><body><script type="application/json" id="viewer-bundle">${JSON.stringify(default2).replace(/</g, "\\u003c")}</script><script nonce="${joined}">{ const script = document.createElement('script'); script.nonce = '${joined}'; script.textContent = JSON.parse(document.getElementById('viewer-bundle').textContent); document.body.append(script); }</script></body></html>`;
}
const map = new Map();
const HIGHLIGHT_LANGUAGES = {
  [FILE_FORMAT.HTML]: "markup",
  [FILE_FORMAT.MARKDOWN]: "markdown",
};
const TEXT_PREVIEW_FORMATS = new Set([
  FILE_FORMAT.TEXT,
  FILE_FORMAT.CODE,
  FILE_FORMAT.MARKDOWN,
]);
async function fetchDocumentBlob({ url, signal }) {
  const response = await fetch(url, {
    signal,
  });
  if (!response.ok) throw Error("Failed to load attachment");
  return await response.blob();
}
function DocumentPreview({ attachment, onClose }) {
  const { blobURL, error, loading } = useAttachmentBlobUrl(attachment);
  const url = blobURL || attachment.metadata?.base64;
  const _ViewxRef = useRef(null);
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
  const matches2 = classifyPreviewFormatResult === FILE_FORMAT.PPTX;
  const isImageAttachmentResult = isImageAttachment(attachment);
  const fileTypeLabel = getFileTypeLabel(attachment);
  const el =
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
  const isMissing = !loading && !error && !!url;
  const classifyPreviewFormatResult2 = isMissing
    ? classifyPreviewFormatResult
    : null;
  const classifyPreviewFormatResult3 = Object.hasOwn(
    options,
    classifyPreviewFormatResult2,
  )
    ? classifyPreviewFormatResult2
    : null;
  const matches3 =
    classifyPreviewFormatResult === FILE_FORMAT.AUDIO ||
    classifyPreviewFormatResult === FILE_FORMAT.VIDEO;
  const isMissing2 =
    !!classifyPreviewFormatResult2 && !isImageAttachmentResult && !matches3;
  const isMissing3 = !!HIGHLIGHT_LANGUAGES[classifyPreviewFormatResult2];
  const isSourceView = isMissing3 && isSourceShown;
  const matches4 =
    classifyPreviewFormatResult2 === FILE_FORMAT.HTML && !isSourceView;
  const isSourceView2 =
    isSourceView || TEXT_PREVIEW_FORMATS.has(classifyPreviewFormatResult2);
  const isMarkdown =
    classifyPreviewFormatResult2 === FILE_FORMAT.MARKDOWN && !isSourceView;
  const language = (function ({ attachment, format, isSourceView }) {
    if (isSourceView) {
      return HIGHLIGHT_LANGUAGES[format];
    }
    if (format === FILE_FORMAT.CODE) {
      return hasCodeExtension(attachment);
    }
    return null;
  })({
    attachment,
    format: classifyPreviewFormatResult2,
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
      element.download = el;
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
    if (!classifyPreviewFormatResult3) return;
    let isCancelled = false;
    (function (props) {
      if (!map.has(props)) {
        const list = DocumentPreviewView2(props).then((result) =>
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
    })(classifyPreviewFormatResult3).then(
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
  }, [classifyPreviewFormatResult3]);
  useEffect(() => {
    let objectURL;
    if (!isMissing2) return;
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
  }, [isMissing2, url, matches]);
  return (
    <AttachmentViewerPanel
      title={el}
      fileTypeLabel={fileTypeLabel}
      isImageAttachmentResult={isImageAttachmentResult}
      metadata={metadata}
      matches={matches}
      totalPages={totalPages}
      matches2={matches2}
      pageCount={pageCount}
      pageNumber={pageNumber}
      _ViewxRef={_ViewxRef}
      isMissing={isMissing3}
      loadStatus={loadStatus}
      setFlag={setIsSourceShown}
      Y10={isSourceShown}
      href={href}
      isMissing2={isMissing}
      handleGlobal={handleGlobal}
      value={isGlobalViewerOpen}
      onClose={onClose}
      downloadFailed={downloadFailed}
      loading={loading}
      matches3={matches3}
      src={url}
      classifyPreviewFormatResult={classifyPreviewFormatResult2}
      setFlag2={setDownloadFailed}
      classifyPreviewFormatResult2={classifyPreviewFormatResult}
      onError={onError}
      isSourceView={isSourceView2}
      blob={blob}
      isMarkdown={isMarkdown}
      language={language}
      onLoad={onLoad}
      matches4={matches4}
      BlobNameView={BlobNameView}
      classifyPreviewFormatResult3={classifyPreviewFormatResult3}
      preview={preview}
      DocumentPreviewView={DocumentPreviewView}
      handleDocumentPreviewLoad={handleDocumentPreviewLoad}
      handlePageChange={setPageNumber}
      attachment={attachment}
    />
  );
}
const DocumentPreviewApi = {
  default: DocumentPreview,
};
export { DocumentPreviewApi };
export {
  postMessageToIframe,
  VIEWER_READY_EVENT,
  VIEWER_ERROR_EVENT,
  VIEWER_LOADED_EVENT,
  toPositivePageCount,
  VIEWER_PAGE_EVENT,
  renderCountFormatCache,
  COUNT_VALUE_PLACEHOLDER,
  handleLocaleRenderCount,
};
